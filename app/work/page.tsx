import type { Metadata } from "next";
import { CtaBand, PageHead, WorkItem } from "@/components/Sections";
import TrackView from "@/components/TrackView";
import { pageMeta } from "@/lib/seo";
import { WORK } from "@/lib/work";

export const metadata: Metadata = pageMeta({
  title: "Web Design & Development Work",
  description:
    "Selected website, product and application design and development work by Oapostrophe, an independent digital studio in Syracuse, NY.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <TrackView event="case_study_viewed" params={{ page: "work" }} />
      <PageHead
        eyebrow="Work"
        title="Designed and built end to end."
        lede="Each project below is labeled for what it is: work for a business, or a product I conceived and built myself. Results are only claimed where they're real."
      />
      <section className="section" aria-label="Projects">
        <div className="wrap work-list">
          {WORK.map((p) => <WorkItem key={p.slug} project={p} headingLevel={2} detailed />)}
        </div>
      </section>
      <CtaBand title="Your project could be next." body="Tell me about your business and what you need. I'll reply within two business days." />
    </>
  );
}
