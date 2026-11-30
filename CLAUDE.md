# Aimen Khan — Portfolio

Personal portfolio site for **Aimen Khan, full-stack developer** (web, mobile apps, SaaS). Separate from the Digital X agency repo at `../digital-x`; nothing is shared between them except the project cover images copied into `public/projects/`.

## Stack

- **Next.js 16** (App Router, `cacheComponents` on) + **TypeScript** + **Tailwind CSS v4** (config lives in `src/app/globals.css`, no tailwind.config).
- Fonts: Geist Sans + Geist Mono via `next/font`.
- One page (`src/app/page.tsx`) made of sections: Header, Hero, About, Skills, Projects, Experience, Contact, Footer.
- Client components only where needed: `Header` (menu, scroll state), `ThemeToggle`, `Tilt` (3D mouse tilt), `ProjectsGrid` (filter tabs), `Contact` (form), `Reveal` (scroll-reveal observer). Everything else is server-rendered.
- Hosting: **Vercel free tier**, free `*.vercel.app` domain. Every push to `main` redeploys.

## Content rules

- **All copy lives in `src/data/profile.ts`**: profile (name, role, email, phone, WhatsApp, LinkedIn, location), nav, about, skills, marquee, projects, experience, contact, site metadata. Components never hardcode text.
- Projects have a `kind` (`web` | `software` | `app`) that drives the filter tabs, a `badge` ("Live" or "Via Digital X"), an optional `live` URL and an optional `more` link. Covers are in `public/projects/` (1200px JPEGs).
- The three live sites are real: eshaorganics.com (WordPress/WooCommerce), kissankidukan.com (Flutter web + Firebase), digitalx-ai.com (Astro). The nine software/SaaS/app entries are the concept showcase projects from the Digital X portfolio and link to `digitalx-ai.com/portfolio/<slug>`.
- **No GitHub links anywhere on the site** (owner's choice). Socials are LinkedIn, email and WhatsApp only.
- Experience entries are still placeholders to confirm with the owner.
- Add a résumé by dropping `resume.pdf` in `public/` and setting `resumeUrl` in `profile.ts`.

## Design

- **Light theme is the default** (owner asked for light and a "more professional" colour than the original lime green). Dark mode is a toggle; the choice is saved in `localStorage("theme")` and applied by an inline `<head>` script before paint. `.dark` on `<html>` switches the palette (`@custom-variant dark`).
- All colours are CSS variables at the top of `globals.css` (`--canvas`, `--surface`, `--fg`, `--muted`, `--accent` indigo, `--accent-2` sky, `--glass`, code-syntax colours). Use the Tailwind classes they generate (`bg-canvas`, `text-fg`, `text-muted`, `bg-accent`, `border-line`…), never raw hex in components.
- `.glass` = frosted surface (backdrop-blur, translucent background, soft shadow). Used on the header when scrolled, chips, cards and the form.
- 3D: `Tilt.tsx` applies perspective rotation from the mouse (fine pointers only, off with reduced motion). The hero scene contains the code card, a CSS cube (`.cube`), an orbit ring (`.orbit`) and floating chips (`.float`) at different `translateZ` depths. Project cards also use `Tilt`.
- Motion: hero uses `animate-fade-up`; everything below the fold uses `data-reveal` (handled by `Reveal.tsx`). Cards rendered by client-side filtering must use `animate-fade-up`, not `data-reveal`, because the observer only runs at mount. Everything respects `prefers-reduced-motion`.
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
