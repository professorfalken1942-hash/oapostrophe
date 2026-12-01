import type { Metadata } from "next";
import { CtaBand, IndustryRows, PageHead } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Industries: Manufacturing, Professional Services & More",
  description:
    "Website design and digital experiences for manufacturers, professional and financial services firms, home services and construction, healthcare practices and technology companies.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHead
        eyebrow="Industries"
        title="Different customers decide in different ways."
        lede="I work with established businesses of every kind. These are the industries where a better website or digital tool most often pays for itself, and where I've thought hardest about what customers need."
      />
      <section className="section" aria-labelledby="ind">
        <div className="wrap">
          <h2 className="sr-only" id="ind">Industries I work with</h2>
          <IndustryRows withOthers />
          <p className="fine-print">Don&apos;t see your industry? Most of what makes a website work is the same everywhere: clarity, credibility and an easy next step.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
