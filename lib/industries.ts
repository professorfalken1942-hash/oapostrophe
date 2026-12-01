export type Industry = {
  slug: string;
  name: string;
  summary: string; // the one-line promise used on the homepage
  metaDescription: string;
  headline: string;
  intro: string;
  challenges: { title: string; body: string }[];
  solutions: { title: string; body: string }[];
  services: string[]; // service slugs
};

// Pages exist for these three. Healthcare and technology appear in the overview only, until there's content worth a page.
export const INDUSTRIES: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing & Engineering",
    summary: "Make complex capabilities easier to understand and turn website visitors into qualified sales opportunities.",
    metaDescription:
      "Website design for manufacturers and engineering firms in Syracuse and Central New York: clear capabilities, product catalogs, quote requests and recruiting.",
    headline: "Your capabilities are complicated. Your website shouldn't be.",
    intro:
      "Buyers and engineers often research a supplier long before they contact sales. If your website can't show what you make, what tolerances you hold and how to request a quote, they'll move on to someone whose site can.",
    challenges: [
      { title: "Technical depth is hard to scan", body: "Capabilities, materials, certifications and equipment lists get buried in long pages or PDFs." },
      { title: "Quote requests arrive incomplete", body: "Generic contact forms mean a round of back-and-forth before sales can price anything." },
      { title: "Recruiting competes with everyone", body: "Skilled trades and engineers judge an employer by its website, too." },
    ],
    solutions: [
      { title: "Capability pages built for scanning", body: "Structured pages and catalogs that let buyers filter by process, material or industry served." },
      { title: "Quote forms that qualify", body: "Request forms that collect drawings, quantities and timelines up front and route them to the right person." },
      { title: "A careers experience", body: "Pages that show the work, the shop and the people, with a simple way to apply." },
    ],
    services: ["web-design", "web-development", "business-automation"],
  },
  {
    slug: "professional-services",
    name: "Professional & Financial Services",
    summary: "Build confidence before the first conversation with a credible, accessible digital experience.",
    metaDescription:
      "Website design for financial advisors, accounting firms, law firms and consultants in Syracuse and Central New York: credible, accessible and built to start conversations.",
    headline: "Earn trust before the first meeting.",
    intro:
      "People choose an advisor, accountant or attorney partly on how the firm presents itself. I spent more than a decade designing for financial services, so I understand the balance between being approachable and being careful about what you say.",
    challenges: [
      { title: "Every firm sounds the same", body: "Generic language makes it hard for prospects to tell why they should choose you." },
      { title: "Compliance shapes the content", body: "Disclosures, review processes and careful wording can leave a site stiff and hard to read." },
      { title: "Clients expect a modern experience", body: "Scheduling, secure document exchange and client portals are becoming the norm." },
    ],
    solutions: [
      { title: "A clear, specific position", body: "Messaging that explains who you serve and how you work, in plain language." },
      { title: "Accessible by default", body: "WCAG 2.2 AA design and development for an audience that often includes older clients." },
      { title: "Client tools", body: "Scheduling, intake and portal experiences connected to the systems you already use." },
    ],
    services: ["web-design", "ux-design", "accessibility"],
  },
  {
    slug: "home-services",
    name: "Home Services & Construction",
    summary: "Turn local searches into qualified project inquiries with a website built around customer intent.",
    metaDescription:
      "Website design for contractors, builders, remodelers and HVAC companies in Syracuse and Central New York: show your work and get better project inquiries.",
    headline: "Turn local searches into the jobs you actually want.",
    intro:
      "Homeowners compare a few contractors on their phones, often in a hurry. Your website has seconds to show the quality of your work, the areas you serve and an easy way to request an estimate.",
    challenges: [
      { title: "Lots of calls, too few good jobs", body: "Unqualified leads take up time that should go to the projects you want." },
      { title: "Your best work is hidden", body: "Project photos sit in a phone or a social feed instead of on your website." },
      { title: "Lead-gen services take a cut", body: "Paying per lead adds up when your own site could bring them in directly." },
    ],
    solutions: [
      { title: "Project galleries that sell", body: "Organized galleries by project type, with the details homeowners want to see." },
      { title: "Estimate requests that qualify", body: "Forms that capture project type, location, budget range and timing before you call back." },
      { title: "Local search foundations", body: "Service-area pages, structured data and Google Business Profile alignment, done honestly." },
    ],
    services: ["web-design", "web-development", "business-automation"],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

export const OTHER_INDUSTRIES = [
  {
    name: "Healthcare & Dental Practices",
    summary: "Give patients clear, accessible information and an easier path to booking an appointment.",
  },
  {
    name: "Technology Companies",
    summary: "Product design, application interfaces, prototypes, design systems and frontend development for growing teams.",
  },
];
