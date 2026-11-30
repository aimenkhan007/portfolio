import { profile, stackMarquee } from "@/data/profile";
import { ArrowRightIcon, DownloadIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      {/* Backdrop */}
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="glow absolute -top-40 left-1/2 -z-10 h-[32rem] w-[60rem] -translate-x-1/2 opacity-70"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        {/* Copy */}
        <div className="min-w-0">
          <span
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted"
            style={{ "--delay": "0ms" } as React.CSSProperties}
          >
            <span className="pulse-dot size-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </span>

          <h1
            className="animate-fade-up mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-7xl"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            {profile.name}
            <span className="mt-2 block text-gradient">{profile.role}</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg text-muted sm:text-xl"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            {profile.tagline} {profile.intro}
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
            style={{ "--delay": "240ms" } as React.CSSProperties}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-medium text-on-accent transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-fg"
              >
                <DownloadIcon /> Résumé
              </a>
            )}
          </div>

          <div
            className="animate-fade-up mt-10 flex items-center gap-4 text-muted"
            style={{ "--delay": "320ms" } as React.CSSProperties}
          >
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-accent">
              <MailIcon />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition-colors hover:text-accent">
              <WhatsappIcon />
            </a>
            <span className="ml-1 font-mono text-xs">{profile.location}</span>
          </div>
        </div>

        {/* Code card */}
        <div className="animate-fade-up min-w-0" style={{ "--delay": "200ms" } as React.CSSProperties}>
          <CodeCard />
        </div>
      </div>

      {/* Stack marquee */}
      <div className="marquee mt-16 overflow-hidden border-y border-line py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 font-mono text-sm text-muted">
          {[...stackMarquee, ...stackMarquee].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span className="size-1 rounded-full bg-line-strong" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Decorative "developer.ts" snippet. Content is pulled from the profile. */
function CodeCard() {
  const stack = stackMarquee.slice(0, 5);
  return (
    <div className="relative">
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-accent/40 via-transparent to-accent-2/40 blur-sm" aria-hidden="true" />
      <div className="rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-muted">developer.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-fg sm:text-sm">
          <code>
            <Line n={1}>
              <K>const</K> <V>developer</V> <O>=</O> <O>{"{"}</O>
            </Line>
            <Line n={2}>
              {"  "}<P>name</P><O>:</O> <S>&quot;{profile.name}&quot;</S><O>,</O>
            </Line>
            <Line n={3}>
              {"  "}<P>role</P><O>:</O> <S>&quot;{profile.role}&quot;</S><O>,</O>
            </Line>
            <Line n={4}>
              {"  "}<P>stack</P><O>:</O> <O>[</O>
              {stack.map((s, i) => (
                <span key={s}>
                  <S>&quot;{s}&quot;</S>
                  {i < stack.length - 1 && <O>, </O>}
                </span>
              ))}
              <O>]</O><O>,</O>
            </Line>
            <Line n={5}>
              {"  "}<P>focus</P><O>:</O> <S>&quot;ship fast, keep it reliable&quot;</S><O>,</O>
            </Line>
            <Line n={6}>
              {"  "}<P>available</P><O>:</O> <B>true</B><O>,</O>
            </Line>
            <Line n={7}>
              <O>{"}"}</O> <K>as const</K><O>;</O>
            </Line>
            <Line n={8}>{" "}</Line>
            <Line n={9}>
              <K>export default</K> <V>developer</V><O>;</O>
            </Line>
          </code>
        </pre>
      </div>
    </div>
  );
}

function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="flex">
      <span className="w-7 shrink-0 select-none text-muted/50">{n}</span>
      <span>{children}</span>
    </span>
  );
}
const K = ({ children }: { children: React.ReactNode }) => <span className="text-[#c792ea]">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="text-[#82aaff]">{children}</span>;
const P = ({ children }: { children: React.ReactNode }) => <span className="text-fg">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-accent">{children}</span>;
const B = ({ children }: { children: React.ReactNode }) => <span className="text-[#f78c6c]">{children}</span>;
const O = ({ children }: { children: React.ReactNode }) => <span className="text-muted">{children}</span>;
