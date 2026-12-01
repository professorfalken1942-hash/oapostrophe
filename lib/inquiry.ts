// Shared by the inquiry form (client) and the API route (server) so both validate the same way.
export const SERVICE_OPTIONS = [
  "Website design or redesign",
  "UX and product design",
  "Web development",
  "Accessibility",
  "Custom applications",
  "AI and automation",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000–$20,000",
  "$20,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–3 months",
  "In 3–6 months",
  "Flexible or not sure",
] as const;

export const PACKAGE_BUDGET: Record<string, string> = {
  Essential: "$2,500–$5,000",
  Growth: "$5,000–$10,000",
  "Custom Digital Solutions": "$10,000–$20,000",
};

export type InquiryKind = "project" | "assessment";
export type InquiryData = Record<string, string>;
export type FieldErrors = Partial<Record<string, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URLISH = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i;

export function validate(kind: InquiryKind, d: InquiryData): FieldErrors {
  const e: FieldErrors = {};
  const v = (k: string) => (d[k] ?? "").trim();
  if (!v("name")) e.name = "Enter your name.";
  else if (v("name").length > 100) e.name = "Name must be 100 characters or fewer.";
  if (kind === "project" && !v("company")) e.company = "Enter your company or organization name.";
  if (!v("email")) e.email = "Enter your email address so I can reply.";
  else if (!EMAIL.test(v("email"))) e.email = "Enter an email address like name@company.com.";
  if (kind === "assessment" && !v("website")) e.website = "Enter the address of the website you'd like reviewed.";
  if (v("website") && !URLISH.test(v("website"))) e.website = "Enter a website address like yourcompany.com.";
  if (kind === "project") {
    if (!(SERVICE_OPTIONS as readonly string[]).includes(v("service"))) e.service = "Choose the service you're most interested in.";
    if (!(BUDGET_OPTIONS as readonly string[]).includes(v("budget"))) e.budget = "Choose an estimated budget, or “Not sure yet.”";
    if (!(TIMELINE_OPTIONS as readonly string[]).includes(v("timeline"))) e.timeline = "Choose when you'd like to start.";
    if (v("message").length < 20) e.message = "Tell me a little about the project (at least 20 characters).";
  }
  for (const k of ["company", "website"]) if (v(k).length > 200) e[k] = "Keep this under 200 characters.";
  if (v("message").length > 4000) e.message = "Keep the description under 4,000 characters.";
  return e;
}
