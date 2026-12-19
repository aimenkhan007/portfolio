/*
  ALL site content lives in this file. Edit the text here and the pages
  update automatically.
*/

export const profile = {
  name: "Aimen Khan",
  initials: "AK",
  /* Profile photo in public/. Set to null to fall back to the initials badge. */
  avatar: null as string | null,
  role: "Full-Stack Software Developer",
  /* Short descriptor used in the footer and social previews. */
  descriptor: "Full-stack developer building web apps, SaaS dashboards, online stores and mobile apps for startups and small businesses.",
  /* The hero's one sentence: who I help and what I build. */
  intro:
    "I help startups and small businesses ship web apps, SaaS dashboards, online stores and mobile apps, from the database to the deployed product.",
  location: "Pakistan",
  workMode: "Remote",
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
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const cta = {
  primary: "View my work",
  secondary: "Let's work together",
  nav: "Let's talk",
};

export const about = {
  heading: "One developer for the whole stack.",
  paragraphs: [
    "I'm a full-stack developer in Pakistan, working remotely with clients in other time zones. I've built for clients since 2023, first as a freelancer and now at Digital X, a digital agency.",
    "Recent work: a WooCommerce store with 90+ products for a skincare brand, a Flutter grocery storefront on Firebase, the Digital X site on Astro and Cloudflare, and Convoyr, a dispatch platform with a Next.js web app, a Flutter driver app and a Supabase backend.",
    "How I work: typed code, business rules enforced in the database where it matters (Convoyr ships with 33 automated database checks covering tenant isolation, driver permissions and the delivery flow), and a handover with hosting and access set up so you can run the product without me.",
  ],
  /* Quick facts shown in the About profile card. */
  facts: [
    { label: "Based in", value: "Pakistan" },
    { label: "Working", value: "Remote, with clients anywhere" },
    { label: "Focus", value: "Web, SaaS & mobile products" },
    { label: "Status", value: "Available for new projects" },
  ],
};

/* "What I build": the services offered. `projects` lists slugs from src/data/projects.ts that show
   this kind of work; links to hidden or missing projects are dropped automatically. */
export type Capability = { title: string; text: string; projects?: string[] };

export const capabilities: Capability[] = [
  { title: "SaaS platforms", text: "Multi-tenant apps with roles, real-time data and per-customer data isolation.", projects: ["convoyr"] },
  { title: "Web applications", text: "Next.js, React and Astro apps and marketing sites, statically rendered where possible.", projects: ["convoyr", "digital-x"] },
  { title: "E-commerce stores", text: "WooCommerce and Shopify stores and custom storefronts with checkout, order tracking and local payment options.", projects: ["esha-organics", "kissan-ki-dukan", "hearthwell", "ember-oak"] },
  { title: "Mobile applications", text: "Cross-platform iOS and Android apps in Flutter, sharing a backend with the web app.", projects: ["convoyr"] },
  { title: "Business dashboards", text: "Admin panels, live maps and operational views that update without a refresh.", projects: ["convoyr"] },
  { title: "APIs & integrations", text: "Database functions, server endpoints, email delivery, spam protection and third-party services.", projects: ["digital-x", "convoyr"] },
  { title: "Custom business software", text: "Dispatch, operations and back-office tools shaped around how a business already works.", projects: ["convoyr"] },
  { title: "Business automation", text: "Workflows that remove repetitive steps, such as invoicing the moment a delivery is proven.", projects: ["convoyr"] },
];


export type SkillGroup = { title: string; items: string[] };

/* Main grid: only skills backed by a published project or live site (named in the comment). */
export const skills: SkillGroup[] = [
  { title: "Frontend", items: ["TypeScript", "React", "Next.js", "Astro", "Tailwind CSS"] }, // Convoyr, Digital X, this site
  { title: "Mobile", items: ["Flutter", "Dart", "Riverpod", "React Native (Expo)", "Progressive web apps"] }, // Convoyr driver app, Wellmora patient app, Kissan Ki Dukan
  { title: "Backend & data", items: ["Node.js & Express", "Prisma", "PostgreSQL & row-level security", "Redis", "Supabase", "Firebase", "Cloudflare Workers & D1", "WordPress & WooCommerce", "Shopify themes (Liquid)", "PHP"] }, // Wellmora, Convoyr, Kissan Ki Dukan, Digital X, Esha Organics, Hearthwell
  { title: "Hosting & delivery", items: ["Vercel", "Cloudflare", "Docker", "GitHub Actions", "Playwright", "Git & GitHub", "Resend email"] }, // Wellmora, Convoyr, Digital X, this site
];

/* Shown as one line under the grid. Tools used in client work without a public project to point to yet. */
export const alsoWorkWith = ["OpenAI & Claude APIs", "n8n & Zapier automations"];


export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Full-Stack Developer",
    company: "Digital X",
    period: "Mar 2025 — Present",
    summary:
      "Designing and building websites, web apps, mobile apps and custom software for the agency and its clients, end to end.",
    bullets: [
      "Build e-commerce and marketing websites with WordPress, WooCommerce, Shopify, Next.js and Astro, including the agency's own site.",
      "Built and shipped web apps, SaaS dashboards, e-commerce, mobile apps and custom business software for agency clients, including CI/CD and SEO. Led the team on some projects and contributed to others.",
      "Ship cross-platform iOS and Android apps with Flutter and React Native, backed by Node.js APIs, Firebase or Supabase.",
    ],
  },
  {
    role: "Software Developer",
    company: "Freelance",
    period: "Jul 2023 — Jan 2025",
    summary: "Built SaaS products, custom software, mobile apps and web apps for clients as an independent developer.",
    bullets: [
      "Developed SaaS platforms and business software from requirements through launch.",
      "Built mobile apps and web applications for small businesses and startups.",
      "Handled hosting, deployment and handover so clients could run their products independently.",
    ],
  },
];

export const contact = {
  heading: "Let's build something.",
  text: "Have a product, a business system or an idea that needs to become real software? Tell me what you're building and what it needs to do.",
  cta: "Start a conversation",
};

export const site = {
  title: "Aimen Khan — Full-Stack Software Developer",
  description:
    "Aimen Khan is a full-stack developer who builds web apps, SaaS dashboards, online stores and mobile apps with Next.js, React, Flutter and Supabase. See live client sites and a demo with source code.",
  keywords: ["Aimen Khan", "full-stack developer", "freelance developer", "Next.js developer", "Flutter developer", "Supabase", "SaaS", "web apps", "mobile apps"],
  /* Set NEXT_PUBLIC_SITE_URL on Vercel once you know your domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aimen-khan.vercel.app",
};
