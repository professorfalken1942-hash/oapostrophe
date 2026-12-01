import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { PageHead } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free Website Assessment",
  description:
    "Request a free initial website review from Oapostrophe in Syracuse, NY: mobile usability, navigation, accessibility, performance, conversion and credibility.",
  path: "/assessment",
});

const areas = [
  ["Mobile usability", "How the site works on the phones most of your visitors use."],
  ["Navigation and structure", "Whether people can find what they came for."],
  ["Accessibility", "Barriers that keep some customers from using the site."],
  ["Performance", "Load speed and the problems that slow it down."],
  ["Conversion", "Where people drop off and what would help them get in touch."],
  ["Credibility", "Whether the site reflects the quality of your business."],
  ["Technical issues", "Broken links, search basics and other visible problems."],
];

export default function AssessmentPage() {
  return (
    <>
      <PageHead
        eyebrow="Free website assessment"
        title="Is your website working as hard as your business?"
        lede="Send me your website and I'll personally review it and reply with what's working, what isn't and where I'd start. No cost and no obligation."
      />
      <section className="section">
        <div className="wrap split">
          <div className="stack-lg">
            <div>
              <h2 className="h3">What I look at</h2>
              <ol className="outcomes" role="list" style={{ gridTemplateColumns: "1fr", marginTop: "1.5rem" }}>
                {areas.map(([t, b], i) => (
                  <li key={t}><span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3 className="h4">{t}</h3><p className="muted">{b}</p></div></li>
                ))}
              </ol>
            </div>
            <div className="prose">
              <h2 className="h3" style={{ color: "var(--ink)" }}>What it is, and isn&apos;t</h2>
              <p>
                This is an initial review done by hand, not an automated report. You&apos;ll get a short, plain-language summary of the most important issues and opportunities.
                A comprehensive audit, with full accessibility testing, analytics review and detailed recommendations, is a separate paid engagement. I&apos;ll tell you if I think you need one.
              </p>
            </div>
          </div>
          <div>
            <h2 className="h3" style={{ marginBottom: "1.5rem" }}>Request your assessment</h2>
            <InquiryForm kind="assessment" />
            <p className="muted" style={{ marginTop: "1.5rem" }}>Ready to talk about a project instead? <Link className="text-link" href="/contact">Start a project</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
