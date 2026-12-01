import type { Metadata } from "next";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { CtaBand, PageHead } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: `About ${SITE.founder}`,
  description:
    "Oapostrophe is Joe O'Leary, a Syracuse product designer and developer with 20+ years in design and over a decade of enterprise financial-services experience.",
  path: "/about",
});

const strengths = [
  "More than 20 years in design, from marketing sites to authenticated enterprise applications",
  "Over a decade designing and building for financial services, where clarity and accuracy carry real weight",
  "Hands-on frontend development: I ship the production code I design",
  "Accessibility practice grounded in WCAG and testing with real assistive technology",
  "Design systems and reusable patterns that teams can build on",
  "Comfortable moving from strategy and research to interface design to deployment",
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="About"
        title="One experienced person, from the first conversation to launch."
        lede={`Oapostrophe is ${SITE.founder}, a product designer and developer based in ${SITE.city}, New York.`}
      />
      <section className="section" aria-labelledby="story">
        <div className="wrap split">
          <div>
            {/* PHOTO: replace this placeholder with the founder's headshot (4:5) via next/image. */}
            <div className="portrait" role="img" aria-label={`Portrait of ${SITE.founder} coming soon`}>
              <BrandMark className="" />
            </div>
          </div>
          <div className="stack-lg">
            <div className="prose stack">
              <h2 className="h2" id="story" style={{ color: "var(--ink)" }}>Why an independent studio</h2>
              <p className="lede">
                For most of my career I&apos;ve worked inside large organizations on products used by a lot of people, where a confusing screen or an inaccessible form has real consequences.
              </p>
              <p>
                That&apos;s where I learned to untangle complicated processes, design systems other people can build on and write front-end code that holds up. I started Oapostrophe to bring that experience to businesses that need it but don&apos;t have an enterprise budget, or don&apos;t want to be one more account at an agency.
              </p>
              <p>
                When you work with Oapostrophe, you work with me. I&apos;ll learn how your business runs, tell you plainly what I think will help and build it myself. If something isn&apos;t a good fit for me, I&apos;ll say so.
              </p>
            </div>
            <div>
              <h2 className="eyebrow">What that means for your project</h2>
              <ul className="cred-list" role="list">
                {strengths.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <p className="btn-row">
              <Link className="link-arrow" href="/work">See the work</Link>
              <a className="link-arrow" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
