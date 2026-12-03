import type { Metadata } from "next";
import Link from "next/link";
import { CarePlans, CtaBand, PageHead, Packages, Process, SectionHead } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "Web Design, UX & Development Services in Syracuse, NY",
  description:
    "Website design, UX and product design, web development, accessibility and business automation from an independent studio in Syracuse, NY. Clear packages with starting prices.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="Services"
        title="Design, development and the strategy that connects them."
        lede="Every project is designed and built by the same person, so you get a straight line from your business goals to working code."
      />
      <section className="section" aria-labelledby="all-services">
        <div className="wrap">
          <h2 className="sr-only" id="all-services">All services</h2>
          <ul className="industry-rows" role="list">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <h3 className="h3">{s.name}</h3>
                <p className="muted">{s.short}</p>
                <Link className="link-arrow" href={`/services/${s.slug}`}>Details<span className="sr-only"> on {s.name}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="packages-heading">
        <div className="wrap">
          <SectionHead eyebrow="Project packages" title="Three places to start" id="packages-heading">
            Most projects fit one of these. If yours doesn&apos;t, we&apos;ll scope it together.
          </SectionHead>
          <Packages />
        </div>
      </section>
      <section className="section" aria-labelledby="care-heading">
        <div className="wrap">
          <SectionHead eyebrow="After launch" title="Ongoing support" id="care-heading">
            Optional monthly plans for businesses that want their website looked after and improved over time.
          </SectionHead>
          <CarePlans />
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="process-heading">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="How a project runs" id="process-heading" />
          <Process />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
