# Aimen Khan — Portfolio

Personal portfolio site for **Aimen Khan, full-stack developer** (web, mobile apps, SaaS). Separate from the Digital X agency repo at `../digital-x`; nothing is shared between them except the project cover images copied into `public/projects/`.

## Stack

- **Next.js 16** (App Router, `cacheComponents` on) + **TypeScript** + **Tailwind CSS v4** (config lives in `src/app/globals.css`, no tailwind.config).
- Fonts: Geist Sans + Geist Mono via `next/font`.
- One page (`src/app/page.tsx`) made of sections: Header, Hero, About, Capabilities, Projects, Experience, Approach, Skills, Contact, Footer.
- Client components only where needed: `Header` (menu, scroll + active-section state), `Tilt` (mouse tilt for the hero visual), `ProjectsGrid` (filter tabs), `Contact` (form), `Reveal` (scroll-reveal observer). Everything else is server-rendered.
- Hosting: **Vercel free tier**, free `*.vercel.app` domain. Every push to `main` redeploys.

## Content rules

- **All copy lives in `src/data/profile.ts`**: profile (name, role, email, phone, WhatsApp, LinkedIn, location), nav, about, skills, marquee, projects, experience, contact, site metadata. Components never hardcode text.
- `capabilities` and `approach` arrays feed the "What I build" and "How I work" sections; `cta` holds button labels. Hero proof numbers are computed from `projects`, never typed by hand.
- Projects have a `kind` (`web` | `software` | `app`) that drives the filter tabs, a `badge` ("Live" or "Via Digital X"), an optional `live` URL and an optional `more` link. Covers are in `public/projects/` (1200px JPEGs).
- The three live sites are real: eshaorganics.com (WordPress/WooCommerce), kissankidukan.com (Flutter web + Firebase), digitalx-ai.com (Astro). The nine software/SaaS/app entries are the concept showcase projects from the Digital X portfolio and link to `digitalx-ai.com/portfolio/<slug>`.
- **No GitHub links anywhere on the site** (owner's choice). Socials are LinkedIn, email and WhatsApp only.
- Experience entries were confirmed by the owner on 30 Nov 2026: Digital X (Mar 2025 — Present, Full-Stack Developer) and Freelance (Jul 2023 — Jan 2025, Software Developer).
- Add a résumé by dropping `resume.pdf` in `public/` and setting `resumeUrl` in `profile.ts`.
- Profile photo: `public/avatar.jpg` (640px, 3D cartoon portrait supplied by the owner), referenced by `profile.avatar`. Shown in the header (replaces the initials box) and the About card. Set `avatar` to `null` to fall back to initials.

## Design

- **Single dark theme, no toggle** (owner's redesign brief, 30 Nov 2026). Deep navy canvas `#070a12`, electric blue `--accent` + indigo `--accent-2`, violet only as a faint tint. All tokens are CSS variables at the top of `globals.css`; use the Tailwind classes they generate (`bg-canvas`, `bg-surface`, `text-fg`, `text-muted`, `bg-accent`, `border-line`…), never raw hex in components.
- **Background**: one fixed `.site-bg` layer in `layout.tsx` (faint grid, radial lighting, two slow-drifting glows, SVG grain). Sections have no backgrounds of their own.
- **Surfaces**: `.panel` (solid card) + `.panel-hover` (border illumination, 2px lift, soft glow). `.glass` only on the header when scrolled, the hero visual and the mobile menu. Buttons: `.btn .btn-primary` (gradient) / `.btn .btn-secondary` (outline).
- **Section pattern**: `Section.tsx` renders `.eyebrow` ("0N — Label"), heading and optional lead (`split` puts the lead beside the heading). Order on the page: Hero, About (`#about`), Capabilities (`#capabilities`), Work (`#work`), Experience, Approach (`#approach`), Skills, Contact.
- **Hero visual** is `HeroVisual.tsx`: an abstract engineering window (API route code, throughput bars, deploy/test tiles, pipeline row) with floating stack labels, wrapped in `Tilt` (max 4°). No avatar card, orb or cube in the hero. The portrait appears only in the header and the About card.
- **Projects** (`ProjectsGrid.tsx`): first card is full-width featured, next two half-width, the rest thirds. Hover = image scale + border glow + arrow nudge. No 3D tilt on cards.
- **Motion**: hero uses `animate-fade-up`; everything below the fold is wrapped in `<Reveal as="li" delay={i * 70}>` (`Reveal.tsx`, a client component that owns the `is-visible` class via state). Never add `is-visible` or `data-reveal` from outside React: an earlier global observer mutated server HTML before Suspense boundaries hydrated and caused hydration mismatches. Cards rendered by client-side filtering use `animate-fade-up`. Everything respects `prefers-reduced-motion`.
- Header highlights the active section with an IntersectionObserver; mobile menu is a full-height panel toggled with `inert`.
- Don't call `new Date()` inside a component render: with `cacheComponents` the prerender fails. Compute at module scope (see `Footer.tsx`).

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
