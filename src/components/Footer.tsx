import { nav, profile } from "@/data/profile";
import { LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";

/* Evaluated once at build time, so the prerender stays static. */
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{profile.descriptor}</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Navigate</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-muted transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Connect</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
                  <LinkedinIcon width={16} height={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
                  <MailIcon width={16} height={16} /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
                  <WhatsappIcon width={16} height={16} /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
