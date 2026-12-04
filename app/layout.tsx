import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, DM_Serif_Display } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Splash from "@/components/Splash";
import JsonLd from "@/components/JsonLd";
import { AREA_SERVED, ORG_ID, PERSON_ID } from "@/lib/schema";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.name} | Web Design & Development Studio in Syracuse, NY`,
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.founder }],
  // Set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Vercel to verify Search Console and Bing Webmaster Tools.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

// Accurate, minimal structured data: a professional service in Syracuse with no street address published.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      logo: `${SITE.url}/logo.jpg`,
      image: `${SITE.url}/opengraph-image`,
      description: SITE.description,
      slogan: SITE.tagline,
      founder: { "@id": PERSON_ID },
      address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: "US" },
      areaServed: AREA_SERVED,
      priceRange: "$$",
      sameAs: [SITE.linkedin, SITE.instagram],
      knowsAbout: ["Web design", "UX design", "Web development", "Web accessibility", "WCAG", "Design systems", "Business process automation"],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.founder,
      jobTitle: "Founder, designer and developer",
      worksFor: { "@id": ORG_ID },
      url: `${SITE.url}/about`,
      sameAs: [SITE.linkedin],
      homeLocation: { "@type": "City", name: "Syracuse, NY" },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": ORG_ID }, inLanguage: "en-US" },
  ],
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`} suppressHydrationWarning>
      <body>
        <Splash />
        <a className="skip-link" href="#main">Skip to main content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <JsonLd data={jsonLd} />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
