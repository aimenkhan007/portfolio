import { cta, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ArrowRightIcon, DownloadIcon } from "./Icons";
import HeroVisual from "./HeroVisual";
import Magnetic from "./Magnetic";
import Clock from "./Clock";
import Scramble from "./Scramble";
import CountUp from "./CountUp";
import Ticker from "./Ticker";
import KineticName from "./KineticName";
import RoleCycle from "./RoleCycle";
import HeroField from "./HeroField";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/* Proof points derived from the real portfolio data, never typed by hand. */
const liveCount = projects.filter((p) => p.type === "live").length;
const proof: { value: React.ReactNode; label: string }[] = [
  { value: <CountUp value={projects.length} delay={400} />, label: "Portfolio projects" },
  { value: <CountUp value={liveCount} delay={550} />, label: "Live in production" },
  { value: "Web · Mobile · SaaS", label: "What I build" },
  { value: profile.workMode, label: `${profile.location}, worldwide` },
];

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-0 pt-14">
      <div className="frame">
        {/* Meta rail */}
        <div className="animate-fade-up grid border-b border-line sm:grid-cols-3" style={d(0)}>
          <div className="flex flex-col gap-1.5 px-5 py-4 sm:px-8">
            <span className="label">Status</span>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-fg">
              <span className="blink size-1.5 bg-accent" aria-hidden="true" />
              <Scramble text={profile.availability} />
            </span>
          </div>
          <div className="flex flex-col gap-1.5 border-t border-line px-5 py-4 sm:border-t-0 sm:border-l sm:px-8">
            <span className="label">Based in</span>
            <span className="font-mono text-xs text-fg">
              <Scramble text={`${profile.location} · ${profile.workMode}`} delay={120} />
            </span>
          </div>
          <div className="flex flex-col gap-1.5 border-t border-line px-5 py-4 sm:border-t-0 sm:border-l sm:px-8">
            <span className="label">Local time</span>
            <Clock timeZone="Asia/Karachi" label="PKT" />
          </div>
        </div>

        {/* Headline: each line rises out of a mask, over a pointer-reactive dot field */}
        <div className="cross relative isolate px-5 pt-16 pb-12 sm:px-8 lg:pt-24 lg:pb-16">
          <HeroField />
          <h1 className="animate-rise text-[3.25rem] leading-[0.95] font-medium tracking-[-0.045em] text-fg sm:text-7xl lg:text-[7.5rem]">
            <KineticName text={profile.name} />
            <RoleCycle phrases={profile.heroLines} />
          </h1>
          <div className="animate-fade-up absolute right-5 bottom-10 hidden flex-col items-center gap-3 sm:right-8 lg:flex" style={d(900)} aria-hidden="true">
            <span className="hint" />
            <span className="label">Scroll</span>
          </div>
        </div>

        {/* Statement + visual */}
        <div className="grid border-t border-line lg:grid-cols-12">
          <div className="animate-fade-up flex flex-col px-5 py-10 sm:px-8 lg:col-span-5 lg:border-r lg:border-line lg:py-14" style={d(300)}>
            <p className="label">— Statement</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-fg sm:text-xl">{profile.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#work" className="btn btn-primary group">
                  {cta.primary}
                  <ArrowRightIcon width={14} height={14} className="transition-transform group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn btn-secondary">
                  {cta.secondary}
                </a>
              </Magnetic>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} className="link label text-fg">
                  <DownloadIcon width={14} height={14} /> Résumé
                </a>
              )}
            </div>
          </div>
          <div className="animate-fade-up border-t border-line p-5 sm:p-8 lg:col-span-7 lg:border-t-0 lg:p-10" style={d(420)}>
            <HeroVisual />
          </div>
        </div>

        {/* Proof row */}
        <dl className="animate-fade-up grid grid-cols-2 border-t border-line lg:grid-cols-4" style={d(500)}>
          {proof.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col gap-2 px-5 py-6 sm:px-8 ${i % 2 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0 lg:border-l" : ""}`}
            >
              <dt className="label order-last">{item.label}</dt>
              <dd className="text-2xl font-medium tracking-tight text-fg sm:text-3xl">{item.value}</dd>
            </div>
          ))}
        </dl>

        <Ticker />
      </div>
    </section>
  );
}
