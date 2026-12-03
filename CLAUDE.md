# Aimen Khan — Portfolio

Personal portfolio site for **Aimen Khan, full-stack developer** (web, mobile apps, SaaS). Separate from the Digital X agency repo at `../digital-x`; nothing is shared between them except the project cover images copied into `public/projects/`.

## Stack

- **Next.js 16** (App Router, `cacheComponents` on) + **TypeScript** + **Tailwind CSS v4** (config lives in `src/app/globals.css`, no tailwind.config).
- Fonts: Geist Sans + Geist Mono via `next/font`.
- One page (`src/app/page.tsx`) made of sections: Header, Hero, About, Capabilities, Projects, Experience, Skills, Contact, Footer.
- Client components only where needed: `Header`, `ProjectsGrid`, `Contact`, `Reveal`, and the small effect components `Cursor`, `Magnetic`, `Clock`, `CountUp`, `Scramble`. Everything else is server-rendered.
- Hosting: **Vercel free tier**, free `*.vercel.app` domain. Every push to `main` redeploys.

## Content rules

- **All copy lives in `src/data/profile.ts`**: profile (name, role, email, phone, WhatsApp, LinkedIn, location), nav, about, skills, marquee, projects, experience, contact, site metadata. Components never hardcode text.
- `capabilities` feeds the "What I build" section; `cta` holds button labels. (A "How I work" section and a "Tools & Practices" skills group existed briefly and were removed at the owner's request on 30 Nov 2026.) Hero proof numbers are computed from `projects`, never typed by hand.
- Projects have a `kind` (`web` | `software` | `app`) that drives the filter tabs, a `badge` ("Live" or "Via Digital X"), an optional `live` URL and an optional `more` link. Covers are in `public/projects/` (1200px JPEGs).
- The three live sites are real: eshaorganics.com (WordPress/WooCommerce), kissankidukan.com (Flutter web + Firebase), digitalx-ai.com (Astro). The nine software/SaaS/app entries are projects delivered through Digital X and link to `digitalx-ai.com/portfolio/<slug>`. The owner does not want them labelled "concept" anywhere on the site (3 Dec 2026); window bars show "software" or "mobile app" instead.
- **No GitHub links anywhere on the site** (owner's choice). Socials are LinkedIn, email and WhatsApp only.
- Experience entries were confirmed by the owner on 30 Nov 2026: Digital X (Mar 2025 — Present, Full-Stack Developer) and Freelance (Jul 2023 — Jan 2025, Software Developer).
- Add a résumé by dropping `resume.pdf` in `public/` and setting `resumeUrl` in `profile.ts`.
- Profile photo: none. `profile.avatar` is `null` (owner asked for the portrait to be removed on 3 Dec 2026), so the header shows the initials mark and the About card has no image. To add one later, drop a square JPEG in `public/` and set `avatar` to its path.

## Design

- **Aesthetic: editorial Swiss minimalism + developer brutalism** (owner's request, 30 Nov 2026). Single dark neutral theme, no toggle. Near-black canvas `#0a0a0a`, warm off-white type, one blue accent `--accent`. **No shadows, glows, blur, gradients or rounded corners.** Hairline rules do all the structure; metadata is monospace uppercase.
- Tokens are CSS variables at the top of `globals.css`; use the Tailwind classes they generate (`bg-canvas`, `bg-surface`, `text-fg`, `text-muted`, `bg-accent`, `border-line`, `border-line-strong`), never raw hex in components.
- **Primitives** (`globals.css`): `.frame` (76rem column with hairline rails on both sides, every section uses it), `.cross` (crosshair at a grid corner), `.label` (mono uppercase meta), `.index` (accent mono numeral like `(01)`), `.cell` + `.cell-hover` (shared-border grid cells), `.panel`, `.btn .btn-primary/.btn-secondary` (square, mono uppercase; primary = off-white fill, hover accent), `.link` (underline draws in), `.field` (underline-only inputs), `.rule`.
- **Section pattern**: `Section.tsx` takes `index`, `label`, `title`, `lead`, optional `flush`. Full-width top rule, then a 12-col header: `(0N) Label` on the left 4 cols, heading + lead on the right 8. `flush` lets children draw their own shared-border grid edge to edge. Page order: Hero, About, Capabilities, Work, Experience, Skills, Contact.
- **Hero**: meta rail (status / location / local time) → giant name + role. The name is `KineticName` (letters stagger out of the mask, weight follows the pointer via Geist's variable `wght`); the second line is `RoleCycle` over `profile.heroLines` (first entry is the real title, server-rendered). Over the first 600px of page scroll both lines drift apart and fade (`.k-shift-l/.k-shift-r`, `scroll(root)` timeline) → statement + CTAs (5 cols) beside `HeroVisual` (7 cols) → proof row of four bordered cells computed from `projects`. `HeroVisual.tsx` is a hairline "editor window" (code, bars, pipeline, stack labels), static, no tilt or floating chips. No portrait on the site; the header uses the initials mark.
- **Projects**: `Showcase.tsx` shows the live products (`projects` with a `live` URL) as a sticky horizontal scroller on ≥1024px with scroll-timeline support (named view timeline `--showcase`, `--n` slides, progress bar); elsewhere the slides stack. `ProjectsGrid.tsx` lists the non-live Digital X projects in a 3-col shared-hairline grid with Software/Apps filters, numbering continuing after the live ones. Every cover sits in a `.window` browser mockup (mono hostname bar). Hover = slight zoom, colour in, first window dot turns accent.
- **Background**: `HeroField.tsx` canvas (dot matrix that brightens/bends near the pointer with a scanline sweep, hero only, paused off-screen) and `.site-bg-spot` (accent radial that follows `--mx/--my` set by `Cursor.tsx`).
- **Capabilities**: numbered `.cell` grid with shared borders, no icons. **Experience / Skills**: editorial table rows (index + period/category on the left, content on the right).
- **Motion**: hero uses `animate-fade-up`; everything below the fold is wrapped in `<Reveal as="li" delay={i * 60}>` (`Reveal.tsx`, a client component that owns the `is-visible` class via state). Never add `is-visible` or `data-reveal` from outside React: an earlier global observer mutated server HTML before Suspense boundaries hydrated and caused hydration mismatches. Cards rendered by client-side filtering use `animate-fade-up`. Everything respects `prefers-reduced-motion`.
- Header: mono numbered nav with active-section highlight (IntersectionObserver); mobile menu is a sibling panel toggled with `inert`, page behind made inert while open.
- Don't call `new Date()` inside a component render: with `cacheComponents` the prerender fails. Compute at module scope (see `Footer.tsx`). The footer's "Build" stamp is the fixed `profile.built` string (owner's choice, 03 Mar 2026), not the deploy date.
- `next dev` does not reliably pick up edits to `globals.css`; restart it after changing that file.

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
