// Conversion events. Sends to GA4 only if gtag has been loaded (set NEXT_PUBLIC_GA_ID).
// Never pass form contents or anything that identifies a person.
export type EventName =
  | "inquiry_started"
  | "inquiry_submitted"
  | "assessment_requested"
  | "email_clicked"
  | "pricing_cta_clicked"
  | "service_viewed"
  | "case_study_viewed";

type Gtag = (cmd: "event", name: string, params?: Record<string, string>) => void;

export function track(name: EventName, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", name, params);
}
