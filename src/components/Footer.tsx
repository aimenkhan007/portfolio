import { nav, profile } from "@/data/profile";

/* Evaluated once at build time, so the prerender stays static. */
const year = new Date().getFullYear();
const built = new Date().toISOString().slice(0, 10);

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="frame">
        <div className="grid lg:grid-cols-12">
          <div className="px-5 py-10 sm:px-8 lg:col-span-6 lg:border-r lg:border-line">
            <p className="text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl">{profile.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{profile.descriptor}</p>
          </div>
          <nav aria-label="Footer" className="border-t border-line px-5 py-8 sm:px-8 lg:col-span-3 lg:border-t-0 lg:border-r lg:border-line">
            <p className="label">Index</p>
            <ul className="mt-4 space-y-2">
              {nav.map((item, i) => (
                <li key={item.href}>
                  <a href={item.href} className="link font-mono text-xs text-muted hover:text-fg">
                    <span className="text-line-strong">0{i + 1}</span> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-line px-5 py-8 sm:px-8 lg:col-span-3 lg:border-t-0">
            <p className="label">Connect</p>
            <ul className="mt-4 space-y-2 font-mono text-xs">
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link text-muted hover:text-fg">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="link text-muted hover:text-fg">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="link text-muted hover:text-fg">
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="label flex flex-col gap-2 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>
            Next.js · Vercel · Build {built}
          </p>
        </div>
      </div>
    </footer>
  );
}
