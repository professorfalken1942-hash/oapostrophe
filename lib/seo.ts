import type { Metadata } from "next";
import { SITE } from "./site";

// Unique title, description and canonical URL for every page.
export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | Web Design & Development Studio in Syracuse, NY`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: SITE.name, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
