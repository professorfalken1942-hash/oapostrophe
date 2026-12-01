import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { validate, type InquiryKind } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

// Best-effort rate limit per server instance: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
}

const FIELDS = ["name", "company", "email", "website", "service", "budget", "timeline", "message"];
const fail = (status: number, error: string, fields?: object) => NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail(400, "The form couldn't be read. Please try again."); }

  const kind: InquiryKind = body.kind === "assessment" ? "assessment" : "project";
  const data: Record<string, string> = {};
  for (const k of FIELDS) data[k] = typeof body[k] === "string" ? (body[k] as string).trim() : "";

  // Spam checks: a hidden field people never fill, and a minimum time on the form.
  if (typeof body.fax === "string" && body.fax) return fail(400, "Your message couldn't be sent.");
  const started = Number(body.started);
  if (!started || Date.now() - started < 3000) return fail(400, "That was quick. Please wait a moment and send it again.");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(429, "Too many submissions from this connection. Please try again later or email me directly.");

  const errors = validate(kind, data);
  if (Object.keys(errors).length) return fail(422, "Some fields need attention.", errors);

  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error("RESEND_API_KEY is not set"); return fail(503, "The form isn't available right now."); }

  const lines = kind === "project"
    ? [`Name: ${data.name}`, `Company: ${data.company}`, `Email: ${data.email}`, `Website: ${data.website || "—"}`, `Service: ${data.service}`, `Budget: ${data.budget}`, `Timeline: ${data.timeline}`, "", data.message]
    : [`Name: ${data.name}`, `Company: ${data.company || "—"}`, `Email: ${data.email}`, `Website: ${data.website}`, "", data.message || "(no notes)"];

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.INQUIRY_FROM || `${SITE.name} website <website@oapostrophe.com>`,
    to: [process.env.INQUIRY_TO || SITE.email],
    replyTo: data.email,
    subject: kind === "project" ? `Project inquiry: ${data.company} (${data.budget})` : `Website assessment request: ${data.website}`,
    text: lines.join("\n"),
  });
  if (error) { console.error("Resend rejected the inquiry:", error.name, error.message); return fail(502, "Your message couldn't be delivered."); }

  return NextResponse.json({ ok: true });
}
