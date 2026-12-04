import Link from "next/link";
import BrandMark from "./BrandMark";
import EmailLink from "./EmailLink";
import { NAV, SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
              <BrandMark />
              <span className="brand-name" aria-hidden="true">oapostrophe</span>
            </Link>
            <p className="footer-statement">
              An independent digital studio in {SITE.city}, {SITE.regionName}. Websites, digital experiences and practical tools for businesses ready to grow.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2>Studio</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
              <li><Link href="/assessment">Website assessment</Link></li>
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><EmailLink /></li>
              <li>{SITE.city}, {SITE.region}</li>
              <li><a href={SITE.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn <span className="sr-only">(opens in a new tab)</span></a></li>
              <li><a href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram <span className="sr-only">(opens in a new tab)</span></a></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p><Link href="/privacy">Privacy policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
