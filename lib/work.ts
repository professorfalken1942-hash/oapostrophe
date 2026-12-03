export type Project = {
  slug: string;
  name: string;
  kind: string; // always say what kind of work this was
  summary: string;
  problem: string;
  challenge: string;
  solution: string;
  capabilities: string[];
  outcome: string;
  images: { src: string; alt: string; w: number; h: number; frame: "desktop" | "phone" | "tablet" }[];
  link?: { href: string; label: string };
};

// Only projects the founder approved for this site. No unverified results.
export const WORK: Project[] = [
  {
    slug: "pastel",
    name: "Pastel Makeup & Style",
    kind: "Small-business website",
    summary: "A booking-focused website for a luxury wedding makeup artist.",
    problem:
      "A wedding makeup artist had outgrown a basic portfolio site. It showed the work but didn't help brides move from browsing to booking.",
    challenge:
      "Keep the artist's work at the center while making the premium positioning, the services and the path to a consultation clear on a phone.",
    solution:
      "A mobile-first Next.js site with a restrained visual system, service pages, HoneyBook booking built into the flow and a content system the artist can update herself. A dedicated page now sells her one-on-one Artist Series course.",
    capabilities: ["Brand-led visual design", "Next.js development", "Booking integration", "Content management", "Mobile-first UX"],
    outcome: "Designed, built and launched, and still evolving as the business adds new offerings.",
    images: [
      { src: "/work/pastel-services-desktop.png", alt: "Pastel services page on desktop: wedding beauty, wedding party and trial session offerings under a minimal navigation bar", w: 1544, h: 1160, frame: "desktop" },
      { src: "/work/pastel-links-phone.png", alt: "Pastel home page on a phone: the Pastel logo above buttons for New Year's Event, Pastel Weddings, The Artist Series and Instagram", w: 780, h: 1740, frame: "phone" },
    ],
    link: { href: "https://pastelmakeupandstyle.com/", label: "Visit the Pastel site" },
  },
  {
    slug: "home-dashboard",
    name: "Home Dashboard",
    kind: "Independent product · private",
    summary: "A wall-mounted touchscreen that runs a household: chores, calendar, groceries and weather.",
    problem:
      "Family logistics were scattered across group texts, a paper calendar and memory, so things slipped.",
    challenge:
      "Design something a whole family would actually use, readable from across a room and forgiving of quick, imprecise taps.",
    solution:
      "A Next.js and Postgres app built for a wall tablet. Chores age visibly from green to red, one tap logs them and another undoes them. The calendar fills itself from a shared feed, and one passcode keeps the tablet signed in.",
    capabilities: ["Product design", "Touch interface design", "Full-stack development", "Data integrations", "Responsive design"],
    outcome: "In daily use at home. It's private, so screenshots use demo data.",
    images: [
      { src: "/work/tablet-home.jpg", alt: "Home dashboard on a wall tablet: clock, chores with colored freshness bars, weather and upcoming events (demo data)", w: 2560, h: 1600, frame: "tablet" },
      { src: "/work/phone-home.jpg", alt: "The same dashboard on a phone, with chores stacked above a tab bar (demo data)", w: 1170, h: 2532, frame: "phone" },
    ],
  },
  {
    slug: "trootone",
    name: "Trootone",
    kind: "Independent product",
    summary: "A free guitar tuner that runs in the phone's browser, with no ads, sign-up or settings in the way.",
    problem: "Most free tuner apps are buried under ads, sign-ups and settings, and their readouts jitter.",
    challenge:
      "Make tuning feel immediate and calm: one tap to start, a reading you can trust and plain-language direction.",
    solution:
      "A progressive web app with automatic string detection, a spring-damped analog needle, five tunings and audio that never leaves the phone. It installs to the home screen and works offline.",
    capabilities: ["Interaction design", "Audio signal processing", "Progressive web app", "Motion design", "Privacy by design"],
    outcome: "Live and free to use.",
    images: [
      { src: "/work/intune.jpg", alt: "Trootone with the A string in tune: the needle centered and green", w: 1170, h: 2532, frame: "phone" },
      { src: "/work/splash.jpg", alt: "Trootone splash screen with its glowing neon wordmark", w: 750, h: 1624, frame: "phone" },
    ],
    link: { href: "https://trootone.vercel.app", label: "Try Trootone" },
  },
];
