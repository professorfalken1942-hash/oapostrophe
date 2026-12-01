export type Service = {
  slug: string;
  name: string;
  short: string; // one line for lists
  metaDescription: string;
  headline: string;
  intro: string;
  problems: string[]; // signs you need this
  deliverables: { title: string; body: string }[];
  approach: string;
  outcomes: string[];
  related: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "web-design",
    name: "Website Design",
    short: "Custom websites designed around your customers, your goals and how you actually sell.",
    metaDescription:
      "Custom website design and redesign in Syracuse, NY. Websites planned around your customers and business goals, built to bring in qualified inquiries.",
    headline: "A website that explains what you do and makes the next step obvious.",
    intro:
      "Most business websites are a brochure that went out of date. I design websites around the questions your customers ask before they call, so the right people understand what you offer, trust you sooner and know exactly how to reach you.",
    problems: [
      "Your website no longer reflects the size or quality of your business.",
      "Visitors can't tell quickly what you do, who you serve or what it costs.",
      "Most of your leads still come from referrals, and the website isn't helping.",
      "Updating a page means calling someone or fighting a page builder.",
    ],
    deliverables: [
      { title: "Structure and content plan", body: "A page map and outline built from what your customers need to know, in the order they need it." },
      { title: "Custom visual design", body: "A design system for your brand: type, color, layout and components that hold together on every page." },
      { title: "Conversion paths", body: "Clear calls to action, inquiry and quote forms, and pages written for the decisions people are making." },
      { title: "Responsive and accessible", body: "Designed for phones first, tested at every size, and checked against WCAG 2.2 AA." },
    ],
    approach:
      "We start with your business, not a template: who buys from you, what they worry about and what a good lead looks like. The design follows from that.",
    outcomes: ["A site that matches the business you run today", "Fewer unqualified calls and better inquiries", "Pages you can update without a developer"],
    related: ["ux-design", "web-development", "accessibility"],
  },
  {
    slug: "ux-design",
    name: "UX & Product Design",
    short: "Research, customer journeys, interface design, prototypes and design systems.",
    metaDescription:
      "UX and product design in Syracuse, NY: research, customer journeys, interface design, prototypes and design systems for websites and applications.",
    headline: "Design the experience before you pay to build it.",
    intro:
      "Complicated products and processes are where design pays for itself. I map how people actually move through your website or application, find where they get stuck, and design screens and flows that make the hard parts simple.",
    problems: [
      "Customers abandon a form, quote request or sign-up partway through.",
      "Your application works, but people need training or support calls to use it.",
      "Each new feature looks and behaves a little differently from the last.",
      "You need a credible prototype to test an idea or show investors.",
    ],
    deliverables: [
      { title: "Discovery and research", body: "Stakeholder interviews, analytics review and customer conversations, summarized into decisions." },
      { title: "Journeys and flows", body: "Maps of how people move through the experience today and how they should." },
      { title: "Interface design and prototypes", body: "High-fidelity screens and clickable prototypes you can test before writing production code." },
      { title: "Design systems", body: "Reusable components and guidelines so your product stays consistent as it grows." },
    ],
    approach:
      "I've spent years designing authenticated, regulated applications where small details carry real consequences. The same discipline works for a quote form or a customer portal.",
    outcomes: ["Fewer abandoned flows", "Less rework once development starts", "A consistent product your team can extend"],
    related: ["web-development", "business-automation", "accessibility"],
  },
  {
    slug: "web-development",
    name: "Web Development",
    short: "Responsive, accessible, maintainable frontend development, integrations and custom applications.",
    metaDescription:
      "Website and web application development in Syracuse, NY. Fast, accessible, maintainable frontend development, integrations and custom business applications.",
    headline: "Built properly, so it's fast, accessible and still easy to change in three years.",
    intro:
      "I design and develop, so nothing gets lost in a handoff. Your site or application is built with modern, well-supported tools, documented, and handed over in an account you own.",
    problems: [
      "Your current site is slow, especially on phones.",
      "It's built on a theme or plugin stack nobody wants to touch.",
      "You need it to connect to your CRM, booking system or other tools.",
      "You need something custom: a calculator, portal or internal tool.",
    ],
    deliverables: [
      { title: "Frontend development", body: "Responsive, standards-based code tuned for Core Web Vitals and search engines." },
      { title: "Content management", body: "A CMS sized to your needs, so you can edit content without breaking the design." },
      { title: "Integrations", body: "Forms, CRMs, scheduling, payments and other services connected cleanly and securely." },
      { title: "Custom applications", body: "Calculators, client portals, dashboards and internal tools built for how you work." },
    ],
    approach:
      "Every build is tested on real devices, checked for accessibility and performance, and handed over with the accounts, code and documentation in your name.",
    outcomes: ["Fast pages that hold up on mobile", "Clean integrations instead of copy-and-paste", "Code you own, documented for whoever comes next"],
    related: ["web-design", "business-automation", "accessibility"],
  },
  {
    slug: "accessibility",
    name: "Accessibility",
    short: "WCAG 2.2 AA design and development, audits and practical fixes.",
    metaDescription:
      "Website accessibility in Syracuse, NY: WCAG 2.2 AA audits, accessible design and development, and practical remediation for small and midsize businesses.",
    headline: "A website everyone can use, including the customers you can't see.",
    intro:
      "Accessibility is part of how I design and build, not an add-on. If your current site has problems, I'll find them with automated tools and hands-on testing, explain them in plain language and fix the ones that matter most first.",
    problems: [
      "You don't know whether your website meets WCAG.",
      "Someone has raised an accessibility concern about your site.",
      "Your forms or menus don't work with a keyboard or screen reader.",
      "You serve older customers, patients or the public.",
    ],
    deliverables: [
      { title: "Accessibility review", body: "Automated scans plus manual keyboard and screen-reader testing, with a prioritized list of issues." },
      { title: "Remediation", body: "Fixes to code, content and design, starting with the barriers that block people from completing tasks." },
      { title: "Accessible design and build", body: "New work designed and built to WCAG 2.2 AA from the start." },
      { title: "Team guidance", body: "Practical guidance for whoever writes your content, so the site stays accessible." },
    ],
    approach:
      "Automated tools catch only part of the problem, so I test by hand too. I'll tell you plainly what was tested and what wasn't. No tool or vendor can honestly promise you complete compliance.",
    outcomes: ["A clear picture of where you stand", "Real barriers removed for real customers", "Accessibility built into your process going forward"],
    related: ["web-design", "web-development", "ux-design"],
  },
  {
    slug: "business-automation",
    name: "AI & Business Automation",
    short: "Practical tools that take repetitive work off your team's plate.",
    metaDescription:
      "Practical AI and business process automation for small and midsize businesses in Syracuse and Central New York: intake, quoting, scheduling and internal tools.",
    headline: "Take the repetitive work off your team's plate.",
    intro:
      "Most businesses don't need an AI strategy. They need fewer hours lost to re-typing, chasing and sorting. I look at how work moves through your business and build focused tools that save time, with people still in charge of the decisions that matter.",
    problems: [
      "Leads arrive by email, phone and web form and get copied into three places.",
      "Quotes, intake forms or reports take hours of manual assembly.",
      "Your team answers the same customer questions every day.",
      "You've tried AI tools, but nothing fits how your business works.",
    ],
    deliverables: [
      { title: "Process review", body: "A walkthrough of how work moves today, where time is lost and what's worth automating." },
      { title: "Workflow automation", body: "Connections between your forms, email, CRM and spreadsheets so information moves on its own." },
      { title: "Intelligent tools", body: "AI-assisted drafting, sorting and summarizing, with review steps where accuracy matters." },
      { title: "Custom internal apps", body: "Small, focused applications for intake, scheduling, quoting or tracking." },
    ],
    approach:
      "I start small, with one process and a measurable time saving, then build on what works. Your data stays in tools you control.",
    outcomes: ["Hours back every week", "Fewer dropped leads and errors", "Tools your team actually uses"],
    related: ["web-development", "ux-design", "web-design"],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

// The four categories on the homepage, each pointing at its detail page.
export const SERVICE_CATEGORIES = [
  {
    n: "01",
    name: "Websites & Digital Experiences",
    body: "Custom websites designed around customer needs, business objectives and measurable performance.",
    href: "/services/web-design",
  },
  {
    n: "02",
    name: "UX & Product Design",
    body: "Research, customer journeys, interface design, prototypes and design systems for websites and applications.",
    href: "/services/ux-design",
  },
  {
    n: "03",
    name: "Development & Engineering",
    body: "Responsive, accessible and maintainable frontend development, integrations and custom business applications.",
    href: "/services/web-development",
  },
  {
    n: "04",
    name: "AI & Business Automation",
    body: "Practical intelligent tools that simplify repetitive tasks, improve workflows and help businesses operate more efficiently.",
    href: "/services/business-automation",
  },
];

export const PACKAGES = [
  {
    name: "Essential",
    price: "$2,500",
    for: "For established businesses that need a professional, modern website.",
    includes: [
      "Up to five pages",
      "Custom responsive design",
      "Frontend development",
      "Technical SEO foundation",
      "Contact forms",
      "Analytics setup",
      "Accessibility and performance checks",
    ],
  },
  {
    name: "Growth",
    price: "$5,000",
    for: "For businesses that want more qualified inquiries and a better experience for their customers.",
    includes: [
      "Up to ten pages",
      "UX discovery and strategy",
      "Customer journey optimization",
      "Custom design and development",
      "Lead-generation workflows",
      "CMS or standard third-party integrations",
      "Conversion tracking",
      "Launch support",
    ],
    featured: true,
  },
  {
    name: "Custom Digital Solutions",
    price: "$10,000",
    for: "For organizations that need a more sophisticated digital experience.",
    includes: [
      "Custom applications",
      "Client portals",
      "Interactive calculators",
      "Dashboards",
      "Design systems",
      "Complex integrations",
      "Business automation",
      "Digital transformation consulting",
    ],
  },
];

export const CARE_PLANS = [
  {
    name: "Website Care",
    price: "$149",
    body: "Hosting oversight, software and security updates, uptime monitoring, backups and a small monthly allowance for content changes.",
  },
  {
    name: "Growth & Optimization",
    price: "$399",
    body: "Everything in Website Care, plus a monthly performance and analytics review, conversion recommendations and a set number of hours for improvements.",
  },
  {
    name: "Fractional UX & Digital Partner",
    price: "$1,500",
    body: "Ongoing senior design and technical support for organizations that need the expertise without a full-time hire, with hours agreed in advance.",
  },
];
