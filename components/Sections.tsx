// Shared page sections. Server components, no client JavaScript.
import Image from "next/image";
import Link from "next/link";
import { CARE_PLANS, PACKAGES, SERVICE_CATEGORIES } from "@/lib/services";
import { INDUSTRIES, OTHER_INDUSTRIES } from "@/lib/industries";
import type { Project } from "@/lib/work";
import TrackedLink from "./TrackedLink";

export function PageHead({ eyebrow, title, lede, crumbs }: { eyebrow: string; title: string; lede?: string; crumbs?: { href: string; label: string }[] }) {
  return (
    <header className="page-head">
      <div className="wrap">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="breadcrumb">
            {crumbs.map((c) => (
              <span key={c.href}><Link href={c.href}>{c.label}</Link> / </span>
            ))}
          </nav>
        )}
        <p className="eyebrow" style={{ marginTop: crumbs ? "1.5rem" : 0 }}>{eyebrow}</p>
        <h1 className="h1">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </header>
  );
}

export function SectionHead({ eyebrow, title, children, id }: { eyebrow: string; title: string; children?: React.ReactNode; id?: string }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" id={id} style={{ marginTop: "1rem" }}>{title}</h2>
      </div>
      {children && <div className="lede">{children}</div>}
    </div>
  );
}

export function CtaBand({
  title = "Let’s build something that moves your business forward.",
  body = "Whether you need a better website, a more effective customer experience or a custom digital solution, let’s talk about what your business needs.",
}: { title?: string; body?: string }) {
  return (
    <section className="section section--band cta-band" aria-labelledby="cta-heading">
      <div className="wrap">
        <p className="eyebrow">Start a conversation</p>
        <h2 className="h1" id="cta-heading" style={{ marginTop: "1.5rem" }}>{title}</h2>
        <p className="lede">{body}</p>
        <div className="btn-row">
          <Link href="/contact" className="btn btn--primary">Start a project</Link>
          <Link href="/assessment" className="btn btn--secondary">Get a website assessment</Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceIndex() {
  return (
    <ul className="service-index" role="list">
      {SERVICE_CATEGORIES.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <span className="n" aria-hidden="true">{s.n}</span>
            <h3 className="h3">{s.name}</h3>
            <p>{s.body}</p>
            <span className="go" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Packages() {
  return (
    <>
      <div className="pricing">
        {PACKAGES.map((p) => (
          <article key={p.name} className={`plan${p.featured ? " plan--featured" : ""}`} aria-labelledby={`plan-${p.name}`}>
            <div>
              <h3 className="h3" id={`plan-${p.name}`}>{p.name}</h3>
              {p.featured && <p className="plan-badge">Most businesses start here</p>}
              <p className="muted" style={{ marginTop: "0.75rem", maxWidth: "22rem" }}>{p.for}</p>
            </div>
            <p className="plan-price"><small>Starting at</small>{p.price}</p>
            <div>
              <ul>{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <TrackedLink
                href={`/contact?package=${encodeURIComponent(p.name)}`}
                className={p.featured ? "btn btn--primary" : "btn btn--secondary"}
                event="pricing_cta_clicked"
                params={{ package: p.name }}
                style={{ marginTop: "1.5rem" }}
              >
                Discuss {p.name}
              </TrackedLink>
            </div>
          </article>
        ))}
      </div>
      <p className="fine-print">
        Prices are starting points. Your final price depends on scope, complexity, content needs and integrations, and you&apos;ll get a written proposal before any work begins.
        Hosting, ongoing maintenance, copywriting and photography aren&apos;t included unless your proposal says so, and each project includes a defined number of revision rounds.
      </p>
    </>
  );
}

export function CarePlans() {
  return (
    <>
      <div className="care">
        {CARE_PLANS.map((c) => (
          <div key={c.name}>
            <h3 className="h4">{c.name}</h3>
            <p className="plan-price">{c.price}<span className="muted" style={{ fontSize: "1rem", fontFamily: "var(--font-body)" }}> / month, starting</span></p>
            <p className="muted">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="fine-print">
        Every plan has a written scope with a set number of hours and response times. There&apos;s no &ldquo;unlimited&rdquo; support; you&apos;ll always know what&apos;s covered.
      </p>
    </>
  );
}

export function IndustryRows({ withOthers = false }: { withOthers?: boolean }) {
  return (
    <ul className="industry-rows" role="list">
      {INDUSTRIES.map((i) => (
        <li key={i.slug}>
          <h3 className="h3">{i.name}</h3>
          <p className="muted">{i.summary}</p>
          <Link className="link-arrow" href={`/industries/${i.slug}`}>More<span className="sr-only"> about {i.name}</span></Link>
        </li>
      ))}
      {withOthers && OTHER_INDUSTRIES.map((i) => (
        <li key={i.name}>
          <h3 className="h3">{i.name}</h3>
          <p className="muted">{i.summary}</p>
          <span />
        </li>
      ))}
    </ul>
  );
}

export const STEPS = [
  { n: "01", title: "Discover", body: "Understand the business, its customers, challenges and objectives. You get a written summary of what I heard and what I recommend." },
  { n: "02", title: "Design", body: "Define the experience, structure, visual direction and functionality. You review real designs, not mood boards, before anything is built." },
  { n: "03", title: "Build", body: "Develop, integrate, test and refine the solution. You can see progress on a private preview link throughout." },
  { n: "04", title: "Launch & Improve", body: "Launch with confidence, measure performance and find the next opportunities. Accounts and code are handed over in your name." },
];

export function Process() {
  return (
    <ol className="process" role="list">
      {STEPS.map((s) => (
        <li key={s.n}>
          <span className="n" aria-hidden="true">{s.n}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function WorkItem({ project, headingLevel = 3, detailed = false }: { project: Project; headingLevel?: 2 | 3; detailed?: boolean }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="work-item" id={project.slug} aria-labelledby={`work-${project.slug}`}>
      <div className="work-media">
        {project.images.map((img) => (
          <div key={img.src} className={`frame frame--${img.frame}`}>
            <Image
              src={img.src}
              alt={img.alt}
              width={img.w}
              height={img.h}
              sizes={img.frame === "phone" ? "(max-width: 900px) 30vw, 200px" : "(max-width: 900px) 90vw, 680px"}
            />
          </div>
        ))}
      </div>
      <div>
        <p className="work-kind">{project.kind}</p>
        <H className="h2" id={`work-${project.slug}`} style={{ marginTop: "1.25rem" }}>{project.name}</H>
        <p className="lede" style={{ marginTop: "1rem" }}>{project.summary}</p>
        <dl className="work-facts">
          <div><dt>The problem</dt><dd>{project.problem}</dd></div>
          {detailed && <div><dt>The design challenge</dt><dd>{project.challenge}</dd></div>}
          <div><dt>The solution</dt><dd>{project.solution}</dd></div>
          {detailed && <div><dt>Where it stands</dt><dd>{project.outcome}</dd></div>}
          <div>
            <dt>Capabilities</dt>
            <dd><ul className="tags" role="list" style={{ marginTop: "0.5rem" }}>{project.capabilities.map((c) => <li key={c}>{c}</li>)}</ul></dd>
          </div>
        </dl>
        {project.link && (
          <p style={{ marginTop: "1.5rem" }}>
            <a className="link-arrow" href={project.link.href} target="_blank" rel="noopener noreferrer">
              {project.link.label}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        )}
      </div>
    </article>
  );
}
