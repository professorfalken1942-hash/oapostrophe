import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHead, SectionHead } from "@/components/Sections";
import { INDUSTRIES, industryBySlug } from "@/lib/industries";
import { serviceBySlug } from "@/lib/services";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, serviceLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  if (!i) return {};
  return pageMeta({ title: `${i.name} Website Design in Syracuse, NY`, description: i.metaDescription, path: `/industries/${i.slug}` });
}

export default async function IndustryPage({ params }: Props) {
  const i = industryBySlug((await params).slug);
  if (!i) notFound();
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: `Website design for ${i.name.toLowerCase()}`, description: i.metaDescription, path: `/industries/${i.slug}`, audience: i.name }),
          breadcrumbLd([{ name: "Industries", path: "/industries" }, { name: i.name, path: `/industries/${i.slug}` }]),
        ]}
      />
      <PageHead eyebrow={i.name} title={i.headline} lede={i.intro} crumbs={[{ href: "/industries", label: "Industries" }]} />
      <section className="section" aria-labelledby="challenges">
        <div className="wrap">
          <SectionHead eyebrow="The problem" title="What gets in the way" id="challenges" />
          <div className="grid-2">
            {i.challenges.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.body}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="solutions">
        <div className="wrap">
          <SectionHead eyebrow="The approach" title="What I'd build" id="solutions" />
          <div className="grid-2">
            {i.solutions.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.body}</p></div>)}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <p className="eyebrow">Services that fit</p>
            <ul className="tags" role="list" style={{ marginTop: "1rem" }}>
              {i.services.map(serviceBySlug).map((s) => s && <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
