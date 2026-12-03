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
    summary: "A branded home for a Syracuse makeup artist: one page that routes every visitor, and a landing page that sells her course.",
    problem:
      "Visitors arrive from Instagram looking for different things: wedding bookings, a seasonal event or her new course for other makeup artists. One generic site was trying to serve all of them at once.",
    challenge:
      "Give each audience an obvious path in a few seconds on a phone, and give the course its own look, separate from the wedding brand, without losing what makes it Pastel.",
    solution:
      "A Next.js site that opens with a short logo intro and a home page of clear choices: the current event, Pastel Weddings, The Artist Series and Instagram. The Artist Series page lays out the course, dates, price, deposit policy and studio location, then sends people to the booking page to enroll.",
    capabilities: ["Brand-led visual design", "Landing page design", "Next.js development", "Booking flow", "Mobile-first UX"],
    outcome: "Live at pastelmakeupandstyle.com, and it changes with the business: new links and pages go up as events and offerings launch.",
    images: [
      { src: "/work/pastel-artist-series-desktop.jpg", alt: "The Artist Series page on desktop: a typewriter-style introduction to a one-to-one makeup course above a black-and-white photo of a makeup kit", w: 1440, h: 1082, frame: "desktop" },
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
