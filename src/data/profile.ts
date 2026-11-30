/*
  ALL site content lives in this file. Edit the text here and the pages
  update automatically. Anything marked TODO is a placeholder to replace.
*/

export const profile = {
  name: "Aimen Khan",
  initials: "AK",
  role: "Full-Stack Developer",
  tagline: "I build websites, web apps and mobile apps end to end.",
  intro:
    "From the interface people tap to the APIs, databases and deployment behind it. I care about clean code, performance and shipping things people actually use.",
  location: "Pakistan · Remote",
  availability: "Available for new projects",
  email: "aimenkhan2510@gmail.com",
  /* Shown as-is; the links use the international form below. */
  phoneDisplay: "+92 331 7611502",
  phoneE164: "+923317611502",
  whatsapp: "https://wa.me/923317611502",
  socials: {
    linkedin: "https://www.linkedin.com/in/aimen-khan-7a5592244",
  },
  /* Put a PDF at public/resume.pdf and set this to "/resume.pdf", or leave null to hide the button. */
  resumeUrl: null as string | null,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  heading: "From online stores to SaaS platforms and mobile apps.",
  paragraphs: [
    "I'm a full-stack developer who builds complete products: the interface people use, the APIs and databases behind it, and the deployment that keeps it running. I've shipped e-commerce stores, agency and marketing websites, SaaS dashboards, custom business software and mobile apps.",
    "On the web I work with TypeScript, React, Next.js and Astro, plus WordPress and WooCommerce for content-driven stores. For mobile I build cross-platform apps with Flutter and React Native, backed by Node.js APIs, Firebase or Supabase, and SQL or NoSQL databases.",
    "Recent work includes a WooCommerce skincare store, a Flutter grocery delivery app, and clinic, ERP, fintech and logistics platforms delivered through Digital X. Whatever the stack, the goal is the same: fast, accessible and easy to maintain.",
  ],
  highlights: [
    { label: "Web development", text: "Marketing sites, e-commerce and web apps" },
    { label: "App development", text: "Cross-platform iOS & Android apps with Flutter and React Native" },
    { label: "Software & SaaS", text: "Dashboards, admin panels, APIs and integrations" },
    { label: "End-to-end ownership", text: "Design, build, deploy, maintain. Clear updates, no surprises" },
  ],
};

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Astro", "Tailwind CSS", "HTML & CSS", "Framer Motion", "Accessibility"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "React Native", "Expo", "iOS & Android", "Push notifications", "App Store & Play publishing"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "GraphQL", "Authentication (JWT, OAuth)", "WordPress & WooCommerce", "PHP", "Stripe & payments", "Webhooks"],
  },
  {
    title: "Data & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "Prisma", "Redis", "Vercel", "Cloudflare Workers", "AWS", "Docker"],
  },
  {
    title: "Tools & Practices",
    items: ["Git & GitHub", "GitHub Actions / CI/CD", "Jest & Playwright", "Figma", "SEO", "Performance tuning", "Responsive design", "Code review"],
  },
  {
    title: "AI & Automation",
    items: ["OpenAI & Claude APIs", "AI chat assistants", "n8n / Zapier automations", "Cursor & Copilot", "Prompt engineering"],
  },
];

/* Shown in the scrolling strip under the hero. The first four also appear in the hero code card. */
export const stackMarquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Flutter",
  "Node.js",
  "Astro",
  "React Native",
  "WordPress",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Supabase",
  "Prisma",
  "Docker",
  "AWS",
  "Vercel",
  "Cloudflare",
  "Stripe",
  "Figma",
];

export type ProjectKind = "web" | "software" | "app";

export const projectKinds: { id: ProjectKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Websites" },
  { id: "software", label: "Software & SaaS" },
  { id: "app", label: "Apps" },
];

export type Project = {
  title: string;
  kind: ProjectKind;
  description: string;
  tags: string[];
  /* Small label on the cover, e.g. "Live" or "Via Digital X". */
  badge?: string;
  /* Live site URL. Leave null to hide the button. */
  live: string | null;
  /* Project page or GitHub repo. Leave null to hide the button. */
  more: { label: string; href: string } | null;
  /* Screenshot in /public, e.g. "/projects/esha.jpg". Omit for gradient art. */
  image?: string;
  /* Cover art accent when there is no image. */
  gradient?: [string, string];
};

/* The Digital X portfolio pages these projects were first published on. */
const dx = (slug: string) => ({ label: "View on Digital X", href: `https://digitalx-ai.com/portfolio/${slug}` });

export const projects: Project[] = [
  /* ---------- Live websites ---------- */
  {
    title: "Esha Organics — Skincare E-commerce Store",
    kind: "web",
    badge: "Live",
    description:
      "Online store for a Pakistani skin, hair and body care brand: 90+ products, kits and deals, shop-by-skin-concern navigation, cash-on-delivery and bank-transfer checkout, order tracking and WhatsApp chat. WordPress + WooCommerce with a custom store plugin.",
    tags: ["WordPress", "WooCommerce", "PHP", "Custom plugin", "E-commerce"],
    live: "https://eshaorganics.com",
    more: null,
    image: "/projects/esha.jpg",
  },
  {
    title: "Kissan Ki Dukan — Online Grocery Store",
    kind: "web",
    badge: "Live",
    description:
      "Grocery delivery storefront for fresh produce, meat and daily essentials: categories, search, wishlist, cart and customer accounts, dark mode, language switcher and push notifications. Built as a Flutter web app backed by Firebase.",
    tags: ["Flutter", "Dart", "Firebase", "PWA", "E-commerce"],
    live: "https://kissankidukan.com",
    more: null,
    image: "/projects/kkd.jpg",
  },
  {
    title: "Digital X — Agency Website",
    kind: "web",
    badge: "Live",
    description:
      "Marketing site for a digital agency: 12 service pages, blog, booking, and a lead form backed by Cloudflare Workers, D1 and Resend. Static-first Astro with React islands, dark/light theme, structured data and Lighthouse 90+.",
    tags: ["Astro", "React", "TypeScript", "Tailwind", "Cloudflare Workers", "D1"],
    live: "https://digitalx-ai.com",
    more: null,
    image: "/projects/dx.jpg",
  },

  /* ---------- Software & SaaS ---------- */
  {
    title: "Clinic Management & Telehealth Platform",
    kind: "software",
    badge: "Via Digital X",
    description:
      "One secure platform for scheduling, patient records, video consultations and insurance claims across eight clinic branches. Staff work from a web dashboard; patients book and join consultations in the iOS and Android app.",
    tags: ["SaaS", "Web dashboard", "iOS & Android", "Video calls", "Healthcare"],
    live: null,
    more: dx("clinic-telehealth-platform"),
    image: "/projects/clinic-platform.jpg",
  },
  {
    title: "Custom ERP & Integration Platform",
    kind: "software",
    badge: "Via Digital X",
    description:
      "A custom ERP core with a secure REST and GraphQL API layer connecting finance, supply chain and HR systems for a manufacturing group, with live monitoring of pipelines, throughput and deployments.",
    tags: ["ERP", "REST", "GraphQL", "Integrations", "Monitoring"],
    live: null,
    more: dx("enterprise-erp-integration"),
    image: "/projects/erp-platform.jpg",
  },
  {
    title: "Real-time Treasury Dashboard",
    kind: "software",
    badge: "Via Digital X",
    description:
      "SaaS dashboard for a fintech's finance team: multi-currency balances, cash-flow and liquidity forecasting, instant settlements and alerts, all in one live view.",
    tags: ["SaaS", "Fintech", "Real-time data", "Charts", "Dashboard"],
    live: null,
    more: dx("fintech-treasury-dashboard"),
    image: "/projects/fintech-treasury.jpg",
  },
  {
    title: "Fleet & Logistics Management Software",
    kind: "software",
    badge: "Via Digital X",
    description:
      "Dispatch software with a live map of every vehicle and shipment, ETAs and status updates, plus a driver tablet app for route timelines and proof of delivery.",
    tags: ["Software", "Live GPS", "Tablet app", "Logistics", "Dashboard"],
    live: null,
    more: dx("fleet-logistics-software"),
    image: "/projects/fleet-logistics.jpg",
  },
  {
    title: "Project Management SaaS",
    kind: "software",
    badge: "Via Digital X",
    description:
      "A clean team workspace for product teams: sprint boards, progress tracking and a shared calendar, designed to stay out of the way.",
    tags: ["SaaS", "Kanban", "Calendar", "UI/UX", "Teams"],
    live: null,
    more: dx("project-management-saas"),
    image: "/projects/project-management.jpg",
  },

  /* ---------- Apps ---------- */
  {
    title: "Ride-hailing & Car Rental Apps",
    kind: "app",
    badge: "Via Digital X",
    description:
      "Rider, driver and car rental apps on one real-time platform, with live GPS tracking, fast driver matching and in-app payments.",
    tags: ["Mobile app", "Real-time", "GPS", "Payments", "3 apps"],
    live: null,
    more: dx("ride-hailing-car-rental-apps"),
    image: "/projects/ride-hailing.jpg",
  },
  {
    title: "Food Delivery App",
    kind: "app",
    badge: "Via Digital X",
    description:
      "A fast, colourful food delivery app with restaurant discovery, meal customisation and live courier tracking. Order to door in three taps.",
    tags: ["Mobile app", "Live tracking", "Ordering", "UI/UX"],
    live: null,
    more: dx("food-delivery-app"),
    image: "/projects/food-delivery.jpg",
  },
  {
    title: "Restaurant Ordering & Loyalty App",
    kind: "app",
    badge: "Via Digital X",
    description:
      "A branded app for a 12-branch restaurant group: order ahead, book tables and earn rewards, connected directly to the kitchen and the till.",
    tags: ["Mobile app", "Loyalty", "Bookings", "POS integration"],
    live: null,
    more: dx("restaurant-ordering-loyalty-app"),
    image: "/projects/restaurant-app.jpg",
  },
  {
    title: "Smart Home Control App",
    kind: "app",
    badge: "Via Digital X",
    description:
      "A connected app that controls lights, climate and audio with energy tracking, plus a companion smartwatch app.",
    tags: ["Mobile app", "IoT", "Watch app", "UI/UX"],
    live: null,
    more: dx("smart-home-control-app"),
    image: "/projects/smart-home.jpg",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    // TODO: confirm dates and details
    role: "Full-Stack Developer",
    company: "Digital X",
    period: "2025 — Present",
    summary: "Building and maintaining the agency's web platform and client projects.",
    bullets: [
      "Designed and shipped the agency site: Astro, React islands, Tailwind, Cloudflare Workers.",
      "Built the lead pipeline: validation, Turnstile, D1 storage and transactional email.",
      "Owned SEO and performance: structured data, sitemaps, security headers, Lighthouse 90+.",
    ],
  },
  {
    // TODO: replace with your real experience
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "2023 — 2025",
    summary: "Delivered websites and web apps for small businesses and startups.",
    bullets: [
      "Scoped, designed and built projects end to end for clients across several industries.",
      "Set up hosting, domains, analytics and handover documentation.",
    ],
  },
];

export const contact = {
  heading: "Let's build something.",
  text: "Have a project in mind, a role to fill or just want to say hi? Send a message and I'll get back to you within a day.",
};

export const site = {
  title: "Aimen Khan — Full-Stack Developer",
  description:
    "Portfolio of Aimen Khan, a full-stack developer building fast, reliable web products with TypeScript, React, Next.js and Node.js.",
  /* Set NEXT_PUBLIC_SITE_URL on Vercel once you know your domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aimenkhan.vercel.app",
};
