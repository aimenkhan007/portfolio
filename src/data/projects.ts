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
export type ProjectCategory = "saas" | "web" | "mobile" | "ecommerce" | "healthcare";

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
  /* Featured projects get a large card (media, stack, Try live demo / View code / Case study) above the grid, in file order. */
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
    /* More apps or sites beyond live and secondary, e.g. a marketing website. */
    more?: { label: string; href: string }[];
    /* Demo versions (e.g. a WordPress Playground link). When set, the project page shows the live web links
       and code on one row and these on a labelled "Demo" row beneath; the main button reads "Visit live site". */
    demos?: { label: string; href: string }[];
    /* Path under /public to a short muted MP4; plays in the featured card and at the top of the project page. */
    video?: string;
  };
  /* Shared demo accounts shown on the project page. Only for fictional demo data.
     title, passwordLabel and note override the defaults ("Try it with a demo login", "Password",
     the daily-reset line); leave accounts out for a password-only login such as a Shopify storefront. */
  demoLogins?: { accounts?: string[]; password: string; title?: string; passwordLabel?: string; note?: string };
  /* One sentence of verified evidence, e.g. test results. Shown under the features. */
  proof?: string;
  /* What the hosted demo can't do, shown in a bordered box. */
  limits?: string;
  /* Context about the project's origin, shown at the end of the page. */
  note?: string;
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
  healthcare: "Healthcare",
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
    slug: "wellmora",
    title: "Wellmora",
    oneLiner: "Telehealth and clinic platform: staff web app, patient mobile app and website",
    type: "demo",
    category: ["healthcare", "saas", "web", "mobile"],
    featured: true,
    status: "published",
    role: "Designer and developer of the demo",
    problem:
      "Small clinics juggle scheduling, patient records and video visits across separate tools, and patients cannot see their own care in one place.",
    features: [
      "Week schedule per clinician with in-person and video visits, double-booking blocked",
      "Patient record with vitals, visits, medications and lab results",
      "Role-based access with an audit log that records every record read and its reason",
      "Patient mobile app: book, join a video visit, view records, medication list",
      "Reminders 24 hours and 1 hour before a visit",
    ],
    decisions: [
      "One shared API and shared validation schemas for the staff app, patient app and site",
      "Every patient-record read writes an audit event, with a required reason for staff",
      "Free-tier hosting only, with a daily automatic data reset so the demo always starts clean",
    ],
    stack: ["Next.js", "React Native (Expo)", "Astro", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "Docker", "Playwright", "Vercel", "GitHub Actions"],
    images: [
      { src: "/projects/wellmora/01-staff-today.webp", alt: "Wellmora staff app front desk view with today's appointments, waiting room and upcoming video visits", width: 1600, height: 1000 },
      { src: "/projects/wellmora/02-staff-schedule.webp", alt: "Wellmora week schedule with a column per clinician and in-person and video visits", width: 1600, height: 1000 },
      { src: "/projects/wellmora/03-staff-patient-record.webp", alt: "Wellmora patient record with vitals and lab results", width: 1600, height: 1000 },
      { src: "/projects/wellmora/04-staff-audit-log.webp", alt: "Wellmora audit log listing each record read and change with user, action and reason", width: 1600, height: 1000 },
      { src: "/projects/wellmora/08-website-hero.webp", alt: "Wellmora website home page with booking call to action and next available video slot", width: 1600, height: 1000 },
      { src: "/projects/wellmora/09-website-doctors.webp", alt: "Wellmora website care team section with clinicians filtered by specialty", width: 1600, height: 641 },
      { src: "/projects/wellmora/05-patient-home.webp", alt: "Wellmora patient app home with today's video visit and medication checklist", phone: true, width: 780, height: 1688 },
      { src: "/projects/wellmora/06-patient-video.webp", alt: "Wellmora patient app video visit waiting room", phone: true, width: 780, height: 1688 },
      { src: "/projects/wellmora/07-patient-book.webp", alt: "Wellmora patient app booking screen with clinician and time selection", phone: true, width: 780, height: 1688 },
    ],
    links: {
      live: "https://wellmora-staff.vercel.app",
      secondary: { label: "Patient app", href: "https://wellmora-app.vercel.app" },
      more: [{ label: "Website", href: "https://wellmora-site.vercel.app" }],
      github: "https://github.com/aimenkhan007/wellmora",
      video: "/projects/wellmora/demo-flow.mp4",
    },
    demoLogins: {
      accounts: ["frontdesk@wellmora.demo", "dr.siddiqui@wellmora.demo", "admin@wellmora.demo", "maya@wellmora.demo"],
      password: "wellmora-demo",
    },
    /* Unit and API counts measured on 11 Dec 2026 by running both suites locally (39 API + 8 shared = 47, all passing). */
    proof:
      "47 unit and API tests and 8 end-to-end tests, run against the live sites, all passing. Automated accessibility checks pass on all three apps.",
    limits:
      "On the hosted demo the video call is simulated: you see the call screen, waiting room and admit flow, but nobody is on the other end. Real two-way video works when the project runs locally.",
    note:
      "Independent demo inspired by a hospital system I delivered with a team. I built the internal software, the website and all UI/UX of the original; the patient app was built by my agency colleagues. All data is fictional. Demo clinic, not a real medical service.",
    year: 2026,
  },
  {
    slug: "hearthwell",
    title: "Hearthwell",
    oneLiner: "Remodeling company website on WordPress and a materials store on Shopify, both with custom themes",
    type: "demo",
    category: ["web", "ecommerce"],
    featured: true,
    status: "published",
    role: "Designer and developer of the demo: the WordPress theme and plugin, the Shopify theme, the seed scripts and the tests",
    problem:
      "A remodeling company needs a site that turns visitors into quote requests, and a shop where homeowners can choose tile, flooring and fixtures, order samples and buy the right quantity without guessing.",
    features: [
      "Custom WordPress theme and plugin: 20 blocks, project and service-area pages, no page builder, and one design-token file shared with the Shopify theme",
      "Kitchen finish picker and a four-step cost estimator that carry into a five-step quote form",
      "Shopify theme written from scratch with 40 demo products, colour swatches and filters that keep their state in the URL",
      "Flooring calculator (room size plus 10% waste, rounded up to boxes) and free samples, up to 5 per order",
      "Room kit builder that adds a whole kit in one request, and a 3D viewer that recolours with the chosen finish",
    ],
    decisions: [
      "WordPress runs in WordPress Playground: one command starts it, a script exports a static copy to Cloudflare Pages, and a link opens the real WordPress site in the browser",
      "Store filters use Shopify's own storefront filtering in a plain form, so a filtered page has its own address and still works without JavaScript",
      "The five-sample limit is a browser-side demo rule, labelled as such; a real store would enforce it on the server with a Cart and Checkout Validation Function",
    ],
    stack: ["WordPress", "PHP", "Shopify (Liquid, Online Store 2.0)", "JavaScript", "GSAP", "Lenis", "esbuild", "WordPress Playground", "Cloudflare Pages", "Playwright", "axe-core"],
    images: [
      { src: "/projects/hearthwell/01-remodeling-home.webp", alt: "Hearthwell Remodeling home page with a full-bleed kitchen photo, the headline and a Get a free quote button", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/02-services.webp", alt: "Photo service cards for kitchen, bathroom and flooring remodeling", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/03-finish-picker.webp", alt: "Kitchen finish picker with cabinet colour, countertop and floor swatches beside material textures", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/04-cost-estimator.webp", alt: "Cost estimator result showing a guide price range and how it was calculated", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/05-before-after.webp", alt: "Before and after slider comparing a worn kitchen with the remodeled one", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/06-store-home.webp", alt: "Hearthwell Supply Shopify store home page with a photo hero and Shop materials and Order free samples buttons", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/07-store-product.webp", alt: "Tile product page with colour swatches, a room view and a box calculator", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/08-store-filters.webp", alt: "Tile collection with availability and material filters and free sample badges", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/09-store-room-kits.webp", alt: "Room kit builder with a choice of kits and one product per step", width: 1600, height: 1000 },
      { src: "/projects/hearthwell/10-remodeling-phone.webp", alt: "Hearthwell Remodeling home page on a phone", phone: true, width: 780, height: 1688 },
      { src: "/projects/hearthwell/11-store-product-phone.webp", alt: "Shopify tile product page on a phone", phone: true, width: 780, height: 1688 },
      { src: "/projects/hearthwell/12-store-filters-phone.webp", alt: "Shopify tile collection on a phone", phone: true, width: 780, height: 1688 },
    ],
    links: {
      live: "https://hearthwell-remodeling.pages.dev",
      more: [{ label: "Shopify store", href: "https://hearthwell-supply.myshopify.com" }],
      demos: [
        {
          label: "Real WordPress demo",
          href: "https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/aimenkhan007/hearthwell/v2.0.0/playground/blueprint-web.json",
        },
      ],
      github: "https://github.com/aimenkhan007/hearthwell",
    },
    demoLogins: {
      title: "Open the Shopify store",
      passwordLabel: "Store password",
      password: "cheiba",
      note: "Hearthwell Supply is a password-protected Shopify development store. Checkout uses Shopify's test payment gateway, so no real orders or payments.",
    },
    /* v2 redesign. Owner's REPORT.md (21 Dec 2026): Lighthouse on all 8 live pages, 3 runs each, mobile and desktop, all 100.
       Re-checked 21 Dec 2026: 15/15 Playwright tests against the live site, Lighthouse 100/100/100/100 on / and
       /kitchen-remodeling/ (mobile and desktop), Shopify Theme Check 50 files with no offenses. */
    proof:
      "15 automated tests (titles, structured data, sitemap, image loading, reduced motion and axe accessibility checks on 9 pages) pass against the live remodeling site. Lighthouse scores 100 in all four categories on all 8 tested pages of the live site, mobile and desktop. Shopify Theme Check: 50 files, no issues.",
    limits:
      "The remodeling site is a static copy of the WordPress site; its quote forms are in demo mode, so answers stay in the browser and are not sent anywhere. The real WordPress demo starts WordPress in your browser and takes about half a minute to load; nothing is saved when you close the tab.",
    note:
      "Independent demo inspired by remodeling and flooring sites I built for clients, rebuilt from scratch with custom themes. Fictional brand: the business, people, projects, prices and reviews are invented. Photos are licensed from Pixabay.",
    year: 2026,
  },
  {
    slug: "ember-oak",
    title: "Ember & Oak",
    oneLiner: "Restaurant website on WordPress with WooCommerce pickup ordering and a custom table reservations plugin",
    type: "demo",
    category: ["web", "ecommerce"],
    featured: true,
    status: "published",
    role: "Designer and developer of the demo: the WordPress theme, both plugins, the static export and the tests",
    problem:
      "A busy restaurant needs a site where guests can browse the menu, order for pickup and book a table, without the kitchen taking more orders per slot than it can cook or two guests getting the same last table.",
    features: [
      "Menu with course tabs, dietary filters and a dish window with add-ons and spice level",
      "WooCommerce pickup ordering in 15-minute slots, up to 8 orders per slot, checked on the server",
      "Custom reservations plugin with a REST API, cancel-by-link, an admin day view and CSV export",
      "Demo gift cards and an events enquiry form; emails are written to an in-admin log instead of being sent",
      "Hero video, embers and scroll animation that all switch off with reduced motion",
    ],
    decisions: [
      "Bookings take a per-date lock, so two parallel requests can't both get the last seat: a test sends them at once and expects one 201 and one 409",
      "Animation libraries (GSAP, ScrollTrigger, Lenis) load only when motion is allowed, after the page is idle: the home page loads 5.9 KB of JavaScript up front",
      "The public demo runs in WordPress Playground, pinned to a git tag and an exact WooCommerce version, and a Node crawler exports a 36-page static copy to GitHub Pages",
    ],
    stack: ["WordPress", "PHP", "WooCommerce", "JavaScript", "Vite", "GSAP", "Lenis", "WordPress REST API", "WordPress Playground", "GitHub Pages", "Playwright", "PHPUnit"],
    images: [
      { src: "/projects/ember-oak/01-home.webp", alt: "Ember & Oak home page with a wood-fired oven hero and Book a table and Order pickup buttons", width: 1600, height: 1000 },
      { src: "/projects/ember-oak/02-menu.webp", alt: "Ember & Oak menu with course tabs, dietary filters and dish cards with prices", width: 1600, height: 1000 },
      { src: "/projects/ember-oak/03-dish-modal.webp", alt: "Dish window for a wood-fired margherita with ingredients, add-ons and an Add to order button", width: 1600, height: 1000 },
      { src: "/projects/ember-oak/04-reservations.webp", alt: "Table booking form with date, party size and 15-minute time slots", width: 1600, height: 1000 },
      { src: "/projects/ember-oak/05-pickup-checkout.webp", alt: "Pickup checkout with a 15-minute slot picker and Pay at pickup, no card fields", width: 1600, height: 1000 },
      { src: "/projects/ember-oak/06-home-phone.webp", alt: "Ember & Oak home page on a phone", phone: true, width: 780, height: 1688 },
      { src: "/projects/ember-oak/07-menu-phone.webp", alt: "Ember & Oak menu with filters on a phone", phone: true, width: 780, height: 1688 },
      { src: "/projects/ember-oak/08-dish-modal-phone.webp", alt: "Dish window for a margherita on a phone", phone: true, width: 780, height: 1688 },
    ],
    links: {
      live: "https://aimenkhan007.github.io/ember-oak/",
      github: "https://github.com/aimenkhan007/ember-oak",
      demos: [
        {
          label: "WordPress demo",
          href: "https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/aimenkhan007/ember-oak/main/blueprint.json",
        },
      ],
    },
    /* PHPUnit re-run 19 Dec 2026 (21 + 6 = 27, all OK). Playwright counts and axe from the project's docs/REPORT.md
       (18-19 Dec 2026). Lighthouse re-run on the live Pages site 19 Dec 2026: home mobile 99/100/100/100, the rest 100. */
    proof:
      "27 PHPUnit tests, including a race test against double booking, and 41 Playwright tests (40 passed and 1 skipped on the public demo). axe finds no accessibility violations on the home, menu, reservations and checkout pages. On the live site, Lighthouse scores 99 to 100 for performance and 100 for accessibility, best practices and SEO on the home and menu pages, mobile and desktop.",
    limits:
      "The live site is a read-only static copy: the menu, filters and dish details work, while ordering, booking, gift cards and enquiries open the WordPress demo. The WordPress demo runs in your browser and takes a minute or two to start the first time, logs every visitor in as admin, and resets when the tab closes. Payment is Pay at pickup only and no emails are sent.",
    note:
      "Independent demo inspired by restaurant and e-commerce sites I have built. Fictional restaurant and data. Photos and video are from Pixabay.",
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
export const featuredProjects = projects.some((p) => p.featured) ? projects.filter((p) => p.featured) : projects.slice(0, 1);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const categoriesInUse = (Object.keys(categoryLabel) as ProjectCategory[]).filter((c) => projects.some((p) => p.category.includes(c)));
