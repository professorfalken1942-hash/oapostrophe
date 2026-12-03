import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHead, SectionHead } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import TrackView from "@/components/TrackView";
import { breadcrumbLd, serviceLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SERVICES, serviceBySlug } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} in Syracuse, NY`, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const related = s.related.map(serviceBySlug).filter(Boolean);
  return (
    <>
      <TrackView event="service_viewed" params={{ service: s.slug }} />
      <JsonLd
        data={[
          serviceLd({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}` }),
          breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]),
        ]}
      />
      <PageHead eyebrow={s.name} title={s.headline} lede={s.intro} crumbs={[{ href: "/services", label: "Services" }]} />
      <section className="section" aria-labelledby="signs">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Is this you?</p>
            <h2 className="h2" id="signs" style={{ marginTop: "1rem" }}>Signs it&apos;s time</h2>
          </div>
          <ul className="check-list" role="list">
            {s.problems.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="deliver">
        <div className="wrap">
          <SectionHead eyebrow="What you get" title="What's included" id="deliver">{s.approach}</SectionHead>
          <div className="grid-2">
            {s.deliverables.map((d) => (
              <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="results">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The goal</p>
            <h2 className="h2" id="results" style={{ marginTop: "1rem" }}>What it should change</h2>
          </div>
          <div className="stack-lg">
            <ul className="check-list" role="list">{s.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            <div>
              <p className="eyebrow">Related services</p>
              <ul className="tags" role="list" style={{ marginTop: "1rem" }}>
                {related.map((r) => r && <li key={r.slug}><Link href={`/services/${r.slug}`}>{r.name}</Link></li>)}
              </ul>
            </div>
            <p><Link className="link-arrow" href="/services">Packages and pricing</Link></p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
