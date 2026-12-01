"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, validate, type FieldErrors, type InquiryKind } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

const LABELS: Record<string, string> = {
  name: "Name", company: "Company", email: "Email", website: "Website", service: "Service of interest",
  budget: "Estimated budget", timeline: "Desired timeline", message: "Project description",
};

const HINTS = new Set(["budget", "message"]);

type Status = "idle" | "sending" | "sent" | "failed";

export default function InquiryForm({ kind = "project", defaults = {} }: { kind?: InquiryKind; defaults?: Record<string, string> }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState("");
  const started = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const isProject = kind === "project";

  function onFirstFocus() {
    if (started.current) return;
    started.current = Date.now();
    if (isProject) track("inquiry_started");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)]));
    const errs = validate(kind, data);
    setErrors(errs);
    setFailure("");
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, started: started.current || Date.now() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        track(isProject ? "inquiry_submitted" : "assessment_requested");
        requestAnimationFrame(() => doneRef.current?.focus());
        return;
      }
      if (json.fields) setErrors(json.fields);
      setFailure(json.error || "Your message couldn't be sent.");
    } catch {
      setFailure("Your message couldn't be sent. Check your connection and try again.");
    }
    setStatus("failed");
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <h2 ref={doneRef} tabIndex={-1}>{isProject ? "Thanks. Your inquiry is in." : "Thanks. Your request is in."}</h2>
        <p className="lede">
          {isProject
            ? "I read every inquiry myself and will reply within two business days, usually sooner, with a few questions or a time to talk."
            : "I'll look at your site and reply within three business days with what I found and where I'd start."}
        </p>
        <p className="muted" style={{ marginTop: "1rem" }}>A copy wasn&apos;t sent to you, so if anything changes, just email <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    );
  }

  const errorKeys = Object.keys(errors).filter((k) => errors[k]);
  const field = (name: string) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [errors[name] ? `e-${name}` : "", HINTS.has(name) ? `h-${name}` : ""].filter(Boolean).join(" ") || undefined,
  });
  const err = (name: string) => (errors[name] ? <p className="field-error" id={`e-${name}`}>{errors[name]}</p> : null);

  return (
    <form className="form" noValidate onSubmit={onSubmit} onFocus={onFirstFocus} aria-describedby="form-note">
      <div ref={summaryRef} tabIndex={-1} aria-live="assertive">
        {(errorKeys.length > 0 || failure) && (
          <div className="form-alert">
            {failure && !errorKeys.length ? (
              <>
                <h2>{failure}</h2>
                <p>Nothing was sent. Please try again, or email me directly at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
              </>
            ) : (
              <>
                <h2>{errorKeys.length === 1 ? "One field needs attention" : `${errorKeys.length} fields need attention`}</h2>
                <ul>{errorKeys.map((k) => <li key={k}><a href={`#f-${k}`}>{LABELS[k] ?? k}: {errors[k]}</a></li>)}</ul>
              </>
            )}
          </div>
        )}
      </div>

      <p id="form-note" className="muted">All fields are required unless marked optional.</p>

      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input {...field("name")} autoComplete="name" defaultValue={defaults.name} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="f-company">Company {!isProject && <span className="req">(optional)</span>}</label>
          <input {...field("company")} autoComplete="organization" />
          {err("company")}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="f-website">Current website {isProject && <span className="req">(optional)</span>}</label>
          <input {...field("website")} type="text" inputMode="url" autoComplete="url" placeholder="yourcompany.com" />
          {err("website")}
        </div>
      </div>

      {isProject && (
        <>
          <div className="field">
            <label htmlFor="f-service">Service of interest</label>
            <select {...field("service")} defaultValue={defaults.service ?? ""}>
              <option value="" disabled>Choose one</option>
              {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
            {err("service")}
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="f-budget">Estimated budget</label>
              <select {...field("budget")} defaultValue={defaults.budget ?? ""}>
                <option value="" disabled>Choose one</option>
                {BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
              <p className="hint" id="h-budget">A range helps me suggest the right scope. It isn&apos;t a commitment.</p>
              {err("budget")}
            </div>
            <div className="field">
              <label htmlFor="f-timeline">Desired timeline</label>
              <select {...field("timeline")} defaultValue="">
                <option value="" disabled>Choose one</option>
                {TIMELINE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
              {err("timeline")}
            </div>
          </div>
        </>
      )}

      <div className="field">
        <label htmlFor="f-message">
          {isProject ? "Brief project description" : <>Anything I should focus on? <span className="req">(optional)</span></>}
        </label>
        <textarea {...field("message")} rows={6} />
        <p className="hint" id="h-message">
          {isProject ? "What do you need, and what would make this project a success?" : "For example: we get traffic but few calls, or the site is hard to use on phones."}
        </p>
        {err("message")}
      </div>

      <div className="trap" aria-hidden="true">
        <label htmlFor="f-fax">Leave this field empty</label>
        <input id="f-fax" name="fax" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : isProject ? "Send inquiry" : "Request my assessment"}
        </button>
        <span role="status" className="sr-only">{status === "sending" ? "Sending your message" : ""}</span>
      </div>
    </form>
  );
}
