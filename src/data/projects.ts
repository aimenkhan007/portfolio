/*
  Every project on the site comes from this file.

  To add a project:
    1. Copy one entry below and change its fields.
    2. Put screenshots in public/projects/<slug>/ (PNG or JPEG, 1600px wide is plenty).
       Next.js serves them as AVIF/WebP at the right size automatically.
       If the cover is a .webp, also save a JPEG copy beside it as <name>.og.jpg for the social card.
    3. Set status: "published". It then appears on the home page, gets its own page at
       /projects/<slug>, and is added to the sitemap.

  Anything marked PLACEHOLDER is waiting for real content from Aimen.
  Never put a number, client name, quote or link here that can't be checked.
*/

/* live = a client site in production, demo = Aimen's own build, team = built in a team (role stated). */
export type ProjectType = "live" | "demo" | "team";
export type ProjectCategory = "saas" | "web" | "mobile" | "ecommerce";

export type ProjectImage = {
  /* Path under /public, or null while the screenshot is still to come (renders a marked placeholder). */
  src: string | null;
  alt: string;
  /* Show inside a phone frame instead of a browser frame. */
  phone?: boolean;
  /* Pixel size of the file, so the frame keeps the screenshot's proportions instead of cropping it. */
  width?: number;
  height?: number;
};

export type Project = {
  slug: string;
  title: string;
  /* One sentence shown on cards. */
  oneLiner: string;
  type: ProjectType;
  /* One or more; drives the filter chips. */
  category: ProjectCategory[];
  /* The featured project gets the large card at the top of the Work section. Only one should be true. */
  featured: boolean;
  status: "published" | "hidden";
  /* What Aimen personally did. Required for team projects. */
  role: string;
  problem: string;
  features: string[];
  /* Three technical decisions, each a short paragraph. */
  decisions: string[];
  stack: string[];
  /* The first image is the cover. */
  images: ProjectImage[];
  links: {
    live?: string;
    /* A second live app, e.g. a driver or admin app. */
    secondary?: { label: string; href: string };
    github?: string;
    /* Path under /public to a short muted MP4 for the featured card. */
    video?: string;
  };
  /* null when the year isn't known yet (PLACEHOLDER). */
  year: number | null;
};

export const typeLabel: Record<ProjectType, string> = {
  live: "Live client site",
  demo: "Demo build",
  team: "Team project (NDA)",
};

export const categoryLabel: Record<ProjectCategory, string> = {
  saas: "SaaS",
  web: "Web apps",
  mobile: "Mobile",
  ecommerce: "E-commerce",
};

export const allProjects: Project[] = [
  /* ---------------------------------------------------------------- Published */
  {
    slug: "convoyr",
    title: "Convoyr",
    oneLiner: "Trucking dispatch platform with a live fleet map, a driver mobile app and automatic invoicing. Next.js, Flutter, Supabase.",
    type: "demo",
    category: ["saas", "web", "mobile"],
    featured: true,
    status: "published",
    role: "Solo build: product design, database and security model, web app, driver app and deployment. An independent rebuild of dispatch systems I worked on in a team for logistics clients under NDA, using fictional companies and data.",
    problem:
      "Small trucking carriers run dispatch across spreadsheets, phone calls and separate billing tools. Convoyr puts dispatching, tracking and invoicing in one place: dispatchers plan loads on a web board, drivers update status from their phone, and the invoice is created the moment a delivery is proven.",
    features: [
      "Dispatch board with drag and drop, kept in sync across browser tabs over Supabase Realtime.",
      "Best-fit driver ranking: a SQL function scores free drivers by distance to pickup, drive time left and equipment.",
      "Live fleet map (MapLibre) with trucks that move every minute, fed by a simulator in the database.",
      "Load record with route progress, stops, documents, charges, driver pay and an activity log.",
      "Flutter driver app with today's load, one button per status step, hours-of-service rings and proof of delivery (photos, receiver name, signature).",
      "Automatic invoices: a database trigger bills the load as soon as the proof of delivery lands.",
      "Public customer tracking link with ETA and position, and no prices or driver details.",
      "One-click demo carrier that resets every night.",
    ],
    decisions: [
      "Row-level security for multi-tenancy. Every business table carries an org_id, and Postgres decides which carrier sees which rows, not the app. Isolation is enforced by row-level security and covered by automated tests in the repo (33 database checks, all passing). Drivers can only read their own loads: status changes go through a database function that allows only the next step and needs a proof of delivery before a load is marked delivered.",
      "Realtime instead of polling. The board, load page and map subscribe to Postgres changes, and the driver app streams its current load, so an assignment made on the board shows up on the phone near-instantly.",
      "The truck simulator lives in the database. It runs on pg_cron every minute, so no service key has to sit in an external scheduler; an Edge Function wraps it for manual runs.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Flutter", "Riverpod", "Supabase", "PostgreSQL", "MapLibre", "Vercel"],
    images: [
      { src: "/projects/convoyr/01-dispatch-board.webp", alt: "Convoyr dispatch board with unassigned and assigned loads", width: 1214, height: 685 },
      { src: "/projects/convoyr/02-load-detail.webp", alt: "Convoyr load record with route progress and stops", width: 1214, height: 685 },
      /* Shown once the file exists in public/; add width and height when it does. */
      { src: "/projects/convoyr/05-overview-map.webp", alt: "Operations overview with KPI cards and live fleet map" },
      { src: "/projects/convoyr/03-driver-today.webp", alt: "Convoyr driver app showing today's load and next stop", phone: true, width: 406, height: 685 },
      { src: "/projects/convoyr/04-proof-of-delivery.webp", alt: "Convoyr driver app proof of delivery with photos and signature", phone: true, width: 406, height: 685 },
    ],
    links: {
      live: "https://convoyr.vercel.app",
      secondary: { label: "Driver app", href: "https://convoyr-driver.vercel.app" },
      github: "https://github.com/aimenkhan007/convoyr",
      /* PLACEHOLDER: optional short muted loop, e.g. "/projects/convoyr/demo.mp4" */
    },
    year: 2026,
  },
  {
    slug: "esha-organics",
    title: "Esha Organics",
    oneLiner: "Online store for a Pakistani skin, hair and body care brand, with 90+ products, kits and deals.",
    type: "live",
    category: ["ecommerce", "web"],
    featured: false,
    status: "published",
    /* PLACEHOLDER: confirm the wording of your role. */
    role: "Developer: built the store and its custom plugin, and launched it.",
    problem:
      "A skin, hair and body care brand needed a store its customers could shop by skin concern, pay for the way they prefer in Pakistan, and get help on quickly.",
    features: [
      "90+ products, kits and deals.",
      "Shop-by-skin-concern navigation.",
      "Cash-on-delivery and bank-transfer checkout.",
      "Order tracking for customers.",
      "WhatsApp chat on every page.",
      "A custom store plugin on top of WooCommerce.",
    ],
    /* PLACEHOLDER: review these; they describe the build, edit the reasoning to match yours. */
    decisions: [
      "WordPress and WooCommerce as the base, so the brand's team can manage products, stock and orders themselves without a developer.",
      "Store-specific behaviour lives in a custom plugin rather than in the theme, so it survives theme updates.",
      "Payment options match how customers in Pakistan buy online: cash on delivery and bank transfer, with WhatsApp as the support channel.",
    ],
    stack: ["WordPress", "WooCommerce", "PHP"],
    images: [{ src: "/projects/esha.jpg", alt: "Esha Organics store home page" }],
    links: { live: "https://eshaorganics.com" },
    year: 2025,
  },
  {
    slug: "kissan-ki-dukan",
    title: "Kissan Ki Dukan",
    oneLiner: "Grocery delivery storefront for fresh produce, meat and daily essentials, built as a Flutter web app on Firebase.",
    type: "live",
    category: ["ecommerce", "web"],
    featured: false,
    status: "published",
    /* PLACEHOLDER: confirm the wording of your role. */
    role: "Developer: built the storefront and its Firebase backend.",
    problem: "A grocery business needed an online storefront where customers can browse fresh produce and essentials, keep a cart and account, and get notified about their orders.",
    features: [
      "Categories, search and a wishlist.",
      "Cart and customer accounts.",
      "Dark mode and a language switcher.",
      "Push notifications.",
      "Installable as a progressive web app.",
    ],
    /* PLACEHOLDER: review these; they describe the build, edit the reasoning to match yours. */
    decisions: [
      "Flutter for the storefront, so one codebase serves the web today and can ship to iOS and Android later.",
      "Firebase as the backend for accounts, data and push notifications, without running a server.",
      "A progressive web app, so customers can install the store from the browser without an app store.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "PWA"],
    images: [{ src: "/projects/kkd.jpg", alt: "Kissan Ki Dukan storefront home page" }],
    links: { live: "https://kissankidukan.com" },
    /* PLACEHOLDER: year built. */
    year: null,
  },
  {
    slug: "digital-x",
    title: "Digital X",
    oneLiner: "Marketing site for a digital agency, with 10+ service pages, a blog, booking and a lead form on Cloudflare.",
    type: "live",
    category: ["web"],
    featured: false,
    status: "published",
    role: "Designed and built the site as Full-Stack Developer at Digital X: front end, lead pipeline, SEO and deployment.",
    problem: "The agency needed a fast marketing site that explains each service on its own page, publishes articles, and turns visitors into qualified leads without a separate CRM.",
    features: [
      "10+ service pages, a blog and a portfolio.",
      "Booking and a lead form with server-side validation and Cloudflare Turnstile spam protection.",
      "Leads stored in Cloudflare D1 and sent by email through Resend.",
      "Light and dark theme.",
      "Structured data and an automatic sitemap.",
    ],
    decisions: [
      "Astro with React islands: pages ship as static HTML, and only interactive parts such as the contact form load JavaScript.",
      "The lead pipeline runs on Cloudflare Workers with D1, so form handling, storage and hosting sit on one platform with no server to maintain.",
      "Spam is stopped before it reaches the inbox: a Turnstile check and validation run on the server before a lead is stored and emailed.",
    ],
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Cloudflare D1", "Resend"],
    images: [{ src: "/projects/dx.jpg", alt: "Digital X agency site home page" }],
    links: { live: "https://digitalx-ai.com" },
    year: 2026,
  },

  /* ---------------------------------------------------------------- Hidden
     Kept for reference. Not rendered anywhere, not in the sitemap or metadata.
     Before publishing one: confirm your role, remove unverified figures, set status. */
  hidden("clinic-telehealth", "Clinic & Telehealth Platform", ["saas", "mobile"], "/projects/clinic-platform.jpg",
    "Scheduling, patient records, video consultations and insurance claims, with a staff web dashboard and a patient app."),
  hidden("custom-erp", "Custom ERP & Integration Platform", ["saas", "web"], "/projects/erp-platform.jpg",
    "A custom ERP core with an API layer connecting finance, supply chain and HR systems, with pipeline monitoring."),
  hidden("treasury-dashboard", "Real-time Treasury Dashboard", ["saas", "web"], "/projects/fintech-treasury.jpg",
    "Dashboard for a finance team: multi-currency balances, cash-flow forecasting, settlements and alerts."),
  hidden("fleet-logistics", "Fleet & Logistics Management", ["saas", "mobile"], "/projects/fleet-logistics.jpg",
    "Dispatch software with a live vehicle map, ETAs and a driver tablet app for proof of delivery."),
  hidden("project-management-saas", "Project Management SaaS", ["saas", "web"], "/projects/project-management.jpg",
    "A team workspace with sprint boards, progress tracking and a shared calendar."),
  hidden("ride-hailing", "Ride-hailing & Car Rental Apps", ["mobile"], "/projects/ride-hailing.jpg",
    "Rider, driver and car rental apps on one real-time platform with GPS tracking and in-app payments."),
  hidden("food-delivery", "Food Delivery App", ["mobile"], "/projects/food-delivery.jpg",
    "Food delivery app with restaurant discovery, meal customization and live courier tracking."),
  hidden("restaurant-ordering", "Restaurant Ordering & Loyalty App", ["mobile"], "/projects/restaurant-app.jpg",
    "Order-ahead, table booking and rewards for a restaurant group, connected to the kitchen and till."),
  hidden("smart-home", "Smart Home Control App", ["mobile"], "/projects/smart-home.jpg",
    "Controls lights, climate and audio with energy tracking, plus a companion smartwatch app."),
];

function hidden(slug: string, title: string, category: ProjectCategory[], image: string, oneLiner: string): Project {
  return {
    slug,
    title,
    oneLiner,
    type: "team",
    category,
    featured: false,
    status: "hidden",
    role: "PLACEHOLDER: your specific role in the team.",
    problem: oneLiner,
    features: [],
    decisions: [],
    stack: [],
    images: [{ src: image, alt: `${title} screenshot` }],
    links: {},
    year: null,
  };
}

/* What the site renders. Components, pages, sitemap and metadata use these, never allProjects. */
export const projects = allProjects.filter((p) => p.status === "published");
export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const categoriesInUse = (Object.keys(categoryLabel) as ProjectCategory[]).filter((c) => projects.some((p) => p.category.includes(c)));
