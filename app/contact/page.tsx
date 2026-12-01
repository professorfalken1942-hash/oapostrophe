import type { Metadata } from "next";
import Link from "next/link";
import EmailLink from "@/components/EmailLink";
import InquiryForm from "@/components/InquiryForm";
import { PageHead } from "@/components/Sections";
import { PACKAGE_BUDGET } from "@/lib/inquiry";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Start a Project",
  description: "Tell Oapostrophe about your website, application or automation project. An independent design and development studio in Syracuse, NY.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ package?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const pkg = (await searchParams).package;
  const budget = pkg ? PACKAGE_BUDGET[pkg] : undefined;
  return (
    <>
      <PageHead
        eyebrow="Start a project"
        title="Tell me about your business and what you need."
        lede="A few details help me come back with useful questions instead of a generic reply. It takes about three minutes."
      />
      <section className="section">
        <div className="wrap split split--wide-left">
          <div>
            <h2 className="sr-only">Project inquiry form</h2>
            <InquiryForm kind="project" defaults={budget ? { budget, service: pkg === "Custom Digital Solutions" ? "Custom applications" : "Website design or redesign" } : {}} />
          </div>
          <aside aria-label="Other ways to reach me">
            <dl className="contact-aside">
              <dt>Prefer email?</dt>
              <dd><EmailLink className="text-link" /></dd>
              <dt>What happens next</dt>
              <dd className="muted">I read every inquiry myself and reply within two business days. If it looks like a fit, we&apos;ll set up a short call, then I&apos;ll send a written proposal with scope and price.</dd>
              <dt>Not ready for a project?</dt>
              <dd className="muted"><Link className="text-link" href="/assessment">Request a free website assessment</Link> and I&apos;ll tell you what I&apos;d fix first.</dd>
              <dt>Based in</dt>
              <dd>{SITE.city}, {SITE.regionName}. Working with businesses across Central New York and the U.S.</dd>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
