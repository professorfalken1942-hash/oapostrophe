import type { Metadata } from "next";
import Link from "next/link";
import SpecSheet from "@/components/SpecSheet";
import { CtaBand, IndustryRows, Packages, Process, SectionHead, ServiceIndex, WorkItem } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { WORK } from "@/lib/work";

export const metadata: Metadata = pageMeta({
  description:
    "Oapostrophe is an independent web design and development studio in Syracuse, NY. Custom websites, UX design, accessible development and practical automation for businesses in Central New York and beyond.",
  path: "/",
});

const outcomes = [
  ["Establish credibility", "Show the quality of your business before anyone picks up the phone."],
  ["Attract qualified customers", "Speak to the people you want to work with, so the wrong fits filter themselves out."],
  ["Explain complex offerings", "Turn technical services and long price lists into something people can follow."],
  ["Reduce friction", "Remove the steps, confusion and dead ends that make people give up."],
  ["Generate leads", "Give every visitor a clear next step and capture what you need to follow up."],
  ["Work more efficiently", "Connect forms, scheduling and follow-up so information stops getting re-typed."],
];

const differentiators = [
  ["Direct access to senior expertise", "You work with me from the first call to launch. No account managers, no junior handoffs."],
  ["Design and development together", "The person designing your site also builds it, so nothing is lost in translation."],
  ["Business-first problem solving", "We start with what the website needs to do for the business, then decide what it should look like."],
  ["Accessibility from the start", "WCAG 2.2 AA is part of the process, not an expensive fix later."],
  ["Transparent pricing and scope", "Written proposals with clear deliverables, revision rounds and prices before work begins."],
  ["Built to last, and yours to keep", "Maintainable code, documented decisions and every account in your name. You're never locked in."],
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Independent digital studio · {SITE.city}, {SITE.region}</p>
            <h1 className="display" id="hero-heading">Better digital experiences. <span className="accent">Better business.</span></h1>
            <p className="lede">
              Oapostrophe designs and builds websites, applications and intelligent digital tools for businesses ready to grow. Senior-level expertise, direct collaboration and thoughtful execution from strategy to launch.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--primary">Start a project</Link>
              <Link href="/work" className="btn btn--secondary">Explore our work</Link>
            </div>
          </div>
          <SpecSheet />
        </div>
      </section>

      {/* 2. Value */}
      <section className="section section--alt" aria-labelledby="value-heading">
        <div className="wrap">
          <SectionHead eyebrow="Why it matters" title="More than a website. A better way to do business." id="value-heading">
            Your website is often the first serious conversation a customer has with your business. It should do real work: build trust, answer questions and bring in the customers you actually want.
          </SectionHead>
          <ol className="outcomes" role="list">
            {outcomes.map(([t, b], i) => (
              <li key={t}>
                <span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="h4">{t}</h3><p className="muted">{b}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section" aria-labelledby="services-heading">
        <div className="wrap">
          <SectionHead eyebrow="Services" title="What I design and build" id="services-heading">
            Four kinds of work, often combined in one project. Every engagement is designed and built by the same person.
          </SectionHead>
          <ServiceIndex />
        </div>
      </section>

      {/* 4. Selected work */}
      <section className="section section--alt" aria-labelledby="work-heading">
        <div className="wrap">
          <SectionHead eyebrow="Selected work" title="Recent projects" id="work-heading">
            A small-business website and two independent products, each designed and built end to end. Every project is labeled for what it is.
          </SectionHead>
          <div className="work-list">
            {WORK.map((p) => <WorkItem key={p.slug} project={p} />)}
          </div>
          <p style={{ marginTop: "4rem" }}><Link className="link-arrow" href="/work">See all work</Link></p>
        </div>
      </section>

      {/* 5. Why Oapostrophe */}
      <section className="section section--band" aria-labelledby="why-heading">
        <div className="wrap">
          <SectionHead eyebrow="Why Oapostrophe" title="Big-picture thinking. Hands-on execution." id="why-heading">
            Agencies are built for teams and handoffs, which suits some projects. An independent studio suits businesses that want one experienced person who understands the strategy and writes the code.
          </SectionHead>
          <div className="diff-grid">
            {differentiators.map(([t, b]) => (
              <div key={t}><h3>{t}</h3><p>{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Packages */}
      <section className="section" aria-labelledby="pricing-heading">
        <div className="wrap">
          <SectionHead eyebrow="Starting points" title="Clear packages. Honest prices." id="pricing-heading">
            Three places to start. Every project gets a written proposal with a fixed scope before any work begins.
          </SectionHead>
          <Packages />
        </div>
      </section>

      {/* 7. Industries */}
      <section className="section section--alt" aria-labelledby="industries-heading">
        <div className="wrap">
          <SectionHead eyebrow="Industries" title="Built around how your customers decide" id="industries-heading">
            I work with businesses of all kinds. These are the ones where better digital experiences make the biggest difference.
          </SectionHead>
          <IndustryRows />
          <p style={{ marginTop: "3rem" }}><Link className="link-arrow" href="/industries">All industries</Link></p>
        </div>
      </section>

      {/* 8. Process */}
      <section className="section" aria-labelledby="process-heading">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="You'll always know what's happening." id="process-heading">
            Four stages, with something for you to review at the end of each one.
          </SectionHead>
          <Process />
        </div>
      </section>

      {/* 9. About */}
      <section className="section section--alt" aria-labelledby="about-heading">
        <div className="wrap split">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="h2" id="about-heading" style={{ marginTop: "1rem" }}>Work directly with the person doing the work.</h2>
          </div>
          <div className="stack">
            <p className="lede">
              I&apos;m {SITE.founder}. I&apos;ve spent more than 20 years in design, including over a decade designing and building complex, authenticated applications in financial services.
            </p>
            <p className="prose">
              That work taught me to handle complicated products, strict accessibility standards and design systems that whole teams depend on. Oapostrophe brings the same discipline to businesses that don&apos;t have an enterprise budget, with one person accountable from strategy through production code.
            </p>
            <p><Link className="link-arrow" href="/about">More about me</Link></p>
          </div>
        </div>
      </section>

      {/* 10. Insights: hidden until real articles are published. */}

      {/* 11. Final CTA */}
      <CtaBand />
    </>
  );
}
