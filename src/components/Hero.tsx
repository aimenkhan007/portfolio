import { cta, profile, projects } from "@/data/profile";
import { ArrowRightIcon, DownloadIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";
import HeroVisual from "./HeroVisual";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/* Proof points derived from the real portfolio data, never typed by hand. */
const liveCount = projects.filter((p) => p.live).length;
const proof = [
  { value: String(projects.length), label: "Portfolio projects" },
  { value: String(liveCount), label: "Live in production" },
  { value: "Web · Mobile · SaaS", label: "What I build" },
  { value: profile.workMode, label: `${profile.location}, worldwide` },
];

export default function Hero() {
  return (
    <section id="top" className="relative scroll-mt-0 overflow-x-clip pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
      <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:items-center">
        {/* Copy */}
        <div className="min-w-0">
          <span
            className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted"
            style={d(0)}
          >
            <span className="pulse-dot size-2 rounded-full" aria-hidden="true" />
            {profile.availability} · {profile.workMode}
          </span>

          <h1
            className="animate-fade-up mt-7 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.25rem]"
            style={d(80)}
          >
            {profile.name}
            <span className="text-gradient mt-2 block pb-1">{profile.role}</span>
          </h1>

          <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={d(160)}>
            {profile.intro}
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3" style={d(240)}>
            <a href="#work" className="btn btn-primary group">
              {cta.primary}
              <ArrowRightIcon width={18} height={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              {cta.secondary}
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-fg">
                <DownloadIcon /> Résumé
              </a>
            )}
          </div>

          <div className="animate-fade-up mt-8 flex items-center gap-4 text-muted" style={d(300)}>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-accent">
              <MailIcon />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition-colors hover:text-accent">
              <WhatsappIcon />
            </a>
          </div>

          <dl className="animate-fade-up mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-[repeat(4,auto)] sm:justify-between" style={d(360)}>
            {proof.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-last mt-1.5 max-w-[9rem] text-xs leading-snug text-muted">{item.label}</dt>
                <dd className="text-xl font-semibold tracking-tight whitespace-nowrap text-fg sm:text-2xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="animate-fade-up min-w-0" style={d(200)}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
