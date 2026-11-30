# Portfolio

Personal portfolio site. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, deployed on Vercel.

## Edit content

Everything on the page comes from **`src/data/profile.ts`**: name, intro, skills, projects, experience, links. Change the text there and the site updates. Search for `TODO` to find the placeholders.

- Add a screenshot for a project: put the image in `public/projects/` and set `image: "/projects/name.png"` on that project.
- Add a résumé: put `resume.pdf` in `public/` and set `resumeUrl: "/resume.pdf"`.
- Colours live in `src/app/globals.css` under `@theme`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
```

## Contact form

`src/app/api/contact/route.ts` sends messages via [Resend](https://resend.com) (free tier, 3,000 emails/month). Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Without them, the form shows a friendly "not set up yet" message with an email fallback.

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project** and import the repo. Framework is detected as Next.js. Click **Deploy**.
3. Your site is live at `https://<project-name>.vercel.app` (free domain, free hosting, HTTPS included).
4. In **Settings → Environment Variables** add `NEXT_PUBLIC_SITE_URL` (your `.vercel.app` URL) and, if you want the form, `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Redeploy once after adding them.
5. Every `git push` to `main` redeploys automatically.

To use a custom domain later: **Settings → Domains** on Vercel, then point the domain's DNS at Vercel as shown there.
