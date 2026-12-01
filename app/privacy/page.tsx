import type { Metadata } from "next";
import { PageHead } from "@/components/Sections";
import EmailLink from "@/components/EmailLink";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Oapostrophe handles the information you share through this website.",
  path: "/privacy",
});

// DRAFT for founder review. Keep it accurate to what the site actually does.
export default function PrivacyPage() {
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy policy" lede="Plain language, short, and accurate to what this site actually does. Last updated December 2026." />
      <section className="section">
        <div className="wrap prose">
          <h2 className="h3" style={{ color: "var(--ink)" }}>What I collect</h2>
          <p>When you send a project inquiry or assessment request, I receive what you type into the form: your name, company, email address, website and project details. I use it only to reply to you and to prepare a proposal or review.</p>
          <h2 className="h3" style={{ color: "var(--ink)", marginTop: "2rem" }}>How it&apos;s sent</h2>
          <p>Form submissions are delivered to my inbox by an email service provider (Resend). I don&apos;t sell, rent or share your information with anyone else, and I don&apos;t add you to a mailing list.</p>
          <h2 className="h3" style={{ color: "var(--ink)", marginTop: "2rem" }}>Analytics</h2>
          <p>If analytics are enabled, they measure things like page views and whether a form was submitted, never what you typed. IP addresses are anonymized and advertising features are turned off.</p>
          <h2 className="h3" style={{ color: "var(--ink)", marginTop: "2rem" }}>Your choices</h2>
          <p>To see, correct or delete anything you&apos;ve sent me, email <EmailLink />.</p>
        </div>
      </section>
    </>
  );
}
