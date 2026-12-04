// One place for facts about the business. Change them here and every page follows.
export const SITE = {
  name: "Oapostrophe",
  url: "https://oapostrophe.com",
  email: "info@oapostrophe.com",
  founder: "Joe O'Leary",
  city: "Syracuse",
  region: "NY",
  regionName: "New York",
  tagline: "Enterprise-quality design. Personal attention.",
  description:
    "Oapostrophe is an independent digital studio in Syracuse, NY. I design and build websites, applications and practical automation for businesses in Central New York and across the country.",
  linkedin: "https://www.linkedin.com/in/joseph-o-leary-976a945/",
  instagram: "https://www.instagram.com/oapostrophe.studio/",
} as const;

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
