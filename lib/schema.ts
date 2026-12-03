// Structured data (schema.org JSON-LD). Keep it accurate: only facts that are true and visible on the site.
import { SITE } from "./site";

export const ORG_ID = `${SITE.url}/#business`;
export const PERSON_ID = `${SITE.url}/about#joe`;

export const AREA_SERVED = [
  { "@type": "City", name: "Syracuse, NY" },
  { "@type": "AdministrativeArea", name: "Onondaga County, NY" },
  { "@type": "AdministrativeArea", name: "Central New York" },
  { "@type": "Country", name: "United States" },
];

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function serviceLd({ name, description, path, audience }: { name: string; description: string; path: string; audience?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    ...(audience ? { audience: { "@type": "BusinessAudience", name: audience } } : {}),
  };
}
