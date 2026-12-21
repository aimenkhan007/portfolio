# Aimen Khan — Portfolio

Personal portfolio site for **Aimen Khan, full-stack developer** (web, mobile apps, SaaS). Separate from the Digital X agency repo at `../digital-x`; nothing is shared between them except the project cover images copied into `public/projects/`.

## Stack

- **Next.js 16** (App Router, `cacheComponents` on) + **TypeScript** + **Tailwind CSS v4** (config lives in `src/app/globals.css`, no tailwind.config).
- Fonts: Geist Sans + Geist Mono via `next/font`.
- Home page (`src/app/page.tsx`): Header, Hero, About, Capabilities, Projects, Experience, Skills, Testimonials (renders nothing while empty), Contact, Footer. Plus one statically generated page per published project at `/projects/[slug]` (`src/app/projects/[slug]/`).
- Client components only where needed: `Header`, `ProjectGrid` (filters), `Contact`, `Reveal`, `Clock`. Everything else is server-rendered.
- Hosting: **Vercel free tier**, free `*.vercel.app` domain. Every push to `main` redeploys.

## Content rules

- **Honesty rules (owner's brief, 9 Dec 2026):** never invent metrics, clients, testimonials, reviews or links. A figure stays only if it was checked against a live source and is written as a rounded "N+" (Esha: 94 products in its WooCommerce Store API -> "90+"; Digital X: 12 service pages in its sitemap -> "10+"). "Lighthouse 90+" was removed because digitalx-ai.com measured 63 for mobile performance. Missing content is a marked PLACEHOLDER, never a guess.
- **Projects live in `src/data/projects.ts`** (typed): slug, title, oneLiner, type (`live` | `demo` | `team`), category[] (`saas` | `web` | `mobile` | `ecommerce`), featured, status (`published` | `hidden`), role, problem, features[], decisions[], stack[], images[] (`src: null` = marked placeholder, `phone: true` = phone frame), links { live, secondary, github, video }, year (`null` = unknown). Components, pages, sitemap and JSON-LD only use `projects` (published), never `allProjects`.
- Type badges: "Live client site", "Demo build", "Team project (NDA)"; Digital X (the owner's employer) shows "Live site". Team projects must state the owner's specific role.
- Published: Convoyr (demo, featured; facts from its public README), Wellmora (demo, featured second; repo at `../clinic & telehealth/wellmora`), Hearthwell (demo, featured third; repo at `../Remodeling/hearthwell`), Ember & Oak (demo, featured fourth; repo at `../hotel`, facts from its `docs/REPORT.md`), Esha Organics, Kissan Ki Dukan, Digital X (facts checked in `../digital-x`).
- Optional project fields: `links.more[]` (extra buttons, e.g. Website), `links.demos[]` (demo versions such as a WordPress Playground link: the project page then shows live web links and code on a "Live site" row with demos on a "Demo" row beneath, and the main button reads "Visit live site"), `links.video` (muted loop: featured card + project hero, the cover then moves into the gallery), `demoLogins`, `proof`, `limits`, `note`. Categories include `healthcare`.
- Wellmora's proof line uses the measured count: 47 unit and API tests (39 API + 8 shared, run locally 11 Dec 2026 against an embedded Postgres); its README still says 44. Never claim HIPAA/compliance, AWS or hosted Lighthouse scores for it, and never name the real hospital that inspired it. Hearthwell's proof line is for its v2 redesign (21 Dec 2026): 15/15 Playwright tests against hearthwell-remodeling.pages.dev, Lighthouse 100 on all 8 live pages (owner's REPORT.md, re-checked on home and kitchen), Shopify Theme Check with 50 files and no offenses; its Playground link is pinned to the `v2.0.1` tag. Its Shopify Playwright tests were not counted: Shopify's bot check blocks automated browsers. Its storefront password is shown on purpose (the Hearthwell README points to it); `demoLogins` without `accounts` renders as a password-only block. The nine old Digital X portfolio entries are `status: "hidden"`: they 404 and appear nowhere.
- **Everything else lives in `src/data/profile.ts`**: profile, nav (`/#section` hrefs so they work from project pages), about, capabilities (each lists project slugs it links to), skills (only skills backed by a published project or live site) + `alsoWorkWith` (AI tools and automations; Shopify moved into skills once Hearthwell was published), experience, contact, site metadata. Testimonials in `src/data/testimonials.ts`.
- Experience entries were confirmed by the owner: Digital X (Mar 2025 — Present, Full-Stack Developer) and Freelance (Jul 2023 — Jan 2025, Software Developer). The Digital X bullets must not name the hidden projects.
- No profile photo (`avatar: null`); header shows the initials mark. Résumé: drop `resume.pdf` in `public/` and set `resumeUrl`.

## Design

- **Aesthetic: editorial Swiss minimalism + developer brutalism**, single dark theme, no toggle. Near-black canvas `#0a0a0a`, off-white type, one blue accent `--accent`. No shadows, glows, blur or gradients. Hairline rules give structure; metadata is monospace uppercase. Tokens are CSS variables at the top of `globals.css`; use the Tailwind classes they generate, never raw hex in components. Don't use `text-line-strong` for text (fails contrast); it's for borders.
- **Primitives** (`globals.css`): `.frame`, `.cross`, `.label`, `.index`, `.cell`, `.panel`, `.btn .btn-primary/.btn-secondary`, `.link`, `.field` (contact inputs; never reuse this class name), `.card` (hairline, 4px hover lift), `.badge`, `.chip`, `.filter` (real buttons with `aria-pressed`), `.window` (browser frame), `.phone`, `.placeholder`.
- **Section pattern**: `Section.tsx` takes `index`, `label`, `title`, `lead`, optional `flush`.
- **Hero**: meta rail (status / location / `Clock`, which server-renders "PKT · UTC+5" and swaps in the live time) -> plain-text name + role + one sentence (no entrance animation: they're the LCP content) -> CTAs -> proof row counted from published projects.
- **Projects**: `Projects.tsx` = a "Live client sites" group first (`ProjectGrid`: every non-featured project, i.e. Esha Organics, Kissan Ki Dukan, Digital X), then a "Demo builds" group with one large card per `featured: true` project, in file order (Convoyr, Wellmora, Hearthwell, Ember & Oak; only the first is labelled "Featured") (`ProjectMedia` plays `links.video` if set, else the first image) + `ProjectGrid` (client-side filter chips; "All" excludes featured projects, a category filter includes them). Cards link to `/projects/[slug]`. Project page: hero image, problem, role, features, decisions, stack, gallery, links, next project; own metadata, OG/Twitter image and CreativeWork JSON-LD. `instant = false` on that route so `notFound()` runs before streaming.
- **Motion** (owner chose quiet motion, 9 Dec 2026): scroll reveals via `<Reveal>` (client component that owns `is-visible`; never add `is-visible`/`data-reveal` from outside React), masked section-heading rise, card hover lift, scroll progress line. Intro curtain, cursor follower, spotlight, dot-field canvas, magnetic buttons, scramble, count-up, ticker, kinetic letters and the fake hero dashboard were removed. Everything respects `prefers-reduced-motion`.
- Images: `next/image` with AVIF/WebP (`next.config.ts`), correct `sizes`, lazy below the fold.
- Don't call `new Date()` inside a component render (prerender fails with `cacheComponents`); compute at module scope. The footer shows the current year only (no build stamp).
- `next dev` does not reliably pick up edits to `globals.css`; restart it after changing that file. Lighthouse against localhost gives a misleading mobile LCP (simulated); measure on a Vercel URL.

## Contact form

`src/app/api/contact/route.ts` → honeypot (`website`) → validate → send via Resend REST API. Needs `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (see `.env.example`). Without them the form returns a friendly "not set up yet" error and the UI shows a mailto fallback. Secrets only in `.env.local` and Vercel env vars, never in Git.

## SEO

Metadata in `layout.tsx` from `site` in `profile.ts`; `NEXT_PUBLIC_SITE_URL` sets canonical/OG URLs. `opengraph-image.tsx` renders the social card at build time. `sitemap.ts`, `robots.ts`, `icon.svg` and a Person JSON-LD block on the page.

## Commands

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build   # type-check + production build (run before committing)
```

Visual checks: headless Chrome via the DevTools protocol works well for screenshots (Chrome's `--window-size` can't go below ~500px, so emulate mobile with `Emulation.setDeviceMetricsOverride`). Let the page scroll with `behavior: "instant"` to trigger reveals before capturing.

## Git & deploy

- Commit identity for this repo: **Aimen Khan `<p54mks2fmg@privaterelay.appleid.com>`** (set locally; it's the Apple relay email on the owner's personal GitHub, `aimenkhan007`). Ask before changing any account or identity value.
- The Mac keychain holds the Digital X GitHub login (`DigitalX007`). Before the first push run `git config credential.username aimenkhan007` so Git asks for this account's token instead.
- Deploy: push `main` to `github.com/aimenkhan007/portfolio` → import in Vercel → add `NEXT_PUBLIC_SITE_URL` (+ Resend vars) → redeploy. Full steps in `README.md`.
- Owner's workflow: review on localhost → say "commit" → say "push it live". Keep instructions numbered and plain.
- Claude's `git push` is blocked in this environment; the owner pushes from the VS Code terminal. Feature work goes on a branch (e.g. `redesign-projects`) so Vercel builds a preview URL before `main` changes.
