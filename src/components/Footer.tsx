import { nav, profile } from "@/data/profile";
import { LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";

/* Evaluated once at build time, so the prerender stays static. */
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-semibold text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {year} · Built with Next.js, deployed on Vercel.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label="Footer">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-4 text-muted">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent">
            <LinkedinIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-accent">
            <MailIcon />
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-accent">
            <WhatsappIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
