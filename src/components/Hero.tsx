import { profile, stackMarquee } from "@/data/profile";
import { ArrowRightIcon, DownloadIcon, LayersIcon, LinkedinIcon, MailIcon, SmartphoneIcon, WhatsappIcon, ZapIcon } from "./Icons";
import Tilt from "./Tilt";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      {/* Backdrop: grid + soft colour blobs */}
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="blob -top-32 left-[10%] h-[28rem] w-[28rem] bg-accent" />
        <div className="blob top-10 right-[5%] h-[24rem] w-[24rem] bg-accent-2" />
        <div className="blob top-[22rem] left-[45%] h-[20rem] w-[20rem] bg-[#c084fc]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Copy */}
        <div className="min-w-0">
          <span className="glass animate-fade-up inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs text-muted" style={d(0)}>
            <span className="pulse-dot size-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </span>

          <h1 className="animate-fade-up mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-7xl" style={d(80)}>
            {profile.name}
            <span className="mt-2 block text-gradient">{profile.role}</span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-lg text-muted sm:text-xl" style={d(160)}>
            {profile.tagline} {profile.intro}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3" style={d(240)}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-medium text-on-accent shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-fg">
                <DownloadIcon /> Résumé
              </a>
            )}
          </div>

          <div className="animate-fade-up mt-10 flex items-center gap-4 text-muted" style={d(320)}>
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

        {/* 3D scene: tilts with the mouse; children float at different depths */}
        <div className="animate-fade-up min-w-0" style={d(200)}>
          <Tilt max={9} className="relative mx-auto max-w-lg py-10 lg:py-14">
            {/* Orbit ring behind everything */}
            <div className="orbit top-1/2 left-1/2 -z-10 size-[26rem] -translate-x-1/2 -translate-y-1/2 sm:size-[30rem]" aria-hidden="true" />

            <div className="preserve-3d" style={{ transform: "translateZ(20px)" }}>
              <CodeCard />
            </div>

            {/* Spinning glass cube */}
            <div className="cube-scene float absolute -top-2 -right-2 sm:-right-6" style={{ "--z": "60px", "--delay": "-2s" } as React.CSSProperties} aria-hidden="true">
              <Cube size={84} />
            </div>

            {/* Floating glass chips */}
            <Chip className="-bottom-1 -left-2 sm:-left-8" z={70} delay="-1s" icon={<ZapIcon width={16} height={16} />} label="Lighthouse 90+" />
            <Chip className="top-1 -left-3 sm:-left-8" z={45} delay="-3.5s" icon={<SmartphoneIcon width={16} height={16} />} label="Web · Mobile · SaaS" />
            <Chip className="-bottom-4 right-4 sm:right-0" z={55} delay="-5s" icon={<LayersIcon width={16} height={16} />} label="Full-stack delivery" />
          </Tilt>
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

function Chip({ className, z, delay, icon, label }: { className: string; z: number; delay: string; icon: React.ReactNode; label: string }) {
  return (
    <div
      className={`float glass absolute flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-fg ${className}`}
      style={{ "--z": `${z}px`, "--delay": delay } as React.CSSProperties}
      aria-hidden="true"
    >
      <span className="text-accent">{icon}</span>
      {label}
    </div>
  );
}

/* CSS-only 3D cube made of six glass faces. */
function Cube({ size }: { size: number }) {
  const h = size / 2;
  const faces = [
    `translateZ(${h}px)`,
    `rotateY(180deg) translateZ(${h}px)`,
    `rotateY(90deg) translateZ(${h}px)`,
    `rotateY(-90deg) translateZ(${h}px)`,
    `rotateX(90deg) translateZ(${h}px)`,
    `rotateX(-90deg) translateZ(${h}px)`,
  ];
  return (
    <div className="cube" style={{ width: size, height: size }}>
      {faces.map((t) => (
        <div key={t} className="cube-face" style={{ transform: t }} />
      ))}
    </div>
  );
}

/* Decorative "developer.ts" snippet. Content is pulled from the profile. */
function CodeCard() {
  const stack = stackMarquee.slice(0, 4);
  return (
    <div className="glass glass-strong rounded-2xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">developer.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-relaxed text-fg">
        <code>
          <Line n={1}><K>const</K> <V>developer</V> <O>=</O> <O>{"{"}</O></Line>
          <Line n={2}>{"  "}<P>name</P><O>:</O> <S>&quot;{profile.name}&quot;</S><O>,</O></Line>
          <Line n={3}>{"  "}<P>role</P><O>:</O> <S>&quot;{profile.role}&quot;</S><O>,</O></Line>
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
          <Line n={5}>{"  "}<P>builds</P><O>:</O> <O>[</O><S>&quot;web&quot;</S><O>, </O><S>&quot;mobile&quot;</S><O>, </O><S>&quot;SaaS&quot;</S><O>]</O><O>,</O></Line>
          <Line n={6}>{"  "}<P>available</P><O>:</O> <B>true</B><O>,</O></Line>
          <Line n={7}><O>{"}"}</O> <K>as const</K><O>;</O></Line>
          <Line n={8}>{" "}</Line>
          <Line n={9}><K>export default</K> <V>developer</V><O>;</O></Line>
        </code>
      </pre>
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
const K = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-kw)">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-var)">{children}</span>;
const P = ({ children }: { children: React.ReactNode }) => <span className="text-fg">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-str)">{children}</span>;
const B = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-bool)">{children}</span>;
const O = ({ children }: { children: React.ReactNode }) => <span className="text-muted">{children}</span>;
