import Link from "next/link";
import { cta, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ArrowRightIcon, DownloadIcon } from "./Icons";
import Clock from "./Clock";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/* Proof points counted from the published projects, never typed by hand. */
const liveCount = projects.filter((p) => p.type === "live").length;
const withSource = projects.filter((p) => p.links.github).length;
const pad = (n: number) => String(n).padStart(2, "0");
const proof = [
  { value: pad(liveCount), label: "Live sites in production" },
  ...(withSource ? [{ value: pad(withSource), label: withSource === 1 ? "Demo with public source code" : "Demos with public source code" }] : []),
  { value: "Web · Mobile · SaaS", label: "What I build" },
  { value: profile.workMode, label: `Based in ${profile.location}` },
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
              <span className="size-1.5 bg-accent" aria-hidden="true" />
              {profile.availability}
            </span>
          </div>
          <div className="flex flex-col gap-1.5 border-t border-line px-5 py-4 sm:border-t-0 sm:border-l sm:px-8">
            <span className="label">Based in</span>
            <span className="font-mono text-xs text-fg">
              {profile.location} · {profile.workMode}
            </span>
          </div>
          <div className="flex flex-col gap-1.5 border-t border-line px-5 py-4 sm:border-t-0 sm:border-l sm:px-8">
            <span className="label">Local time</span>
            <Clock timeZone="Asia/Karachi" label="PKT" offset="UTC+5" />
          </div>
        </div>

        {/* Name, role and the one sentence that says who I help and what I build */}
        <div className="cross px-5 pt-16 pb-14 sm:px-8 lg:pt-24 lg:pb-20">
          <h1 className="animate-rise text-[3.25rem] leading-[0.95] font-medium tracking-[-0.045em] text-fg sm:text-7xl lg:text-[7.5rem]">
            <span className="mask block" style={d(60)}>
              <span className="mask-in">{profile.name}</span>
            </span>
            <span className="mask mt-3 block text-muted lg:mt-4" style={d(160)}>
              <span className="mask-in">{profile.role}</span>
            </span>
          </h1>
          <p className="animate-fade-up mt-10 max-w-3xl text-xl leading-relaxed text-fg sm:text-2xl" style={d(280)}>
            {profile.intro}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-3" style={d(360)}>
            <Link href="/#work" className="btn btn-primary group">
              {cta.primary}
              <ArrowRightIcon width={14} height={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/#contact" className="btn btn-secondary">
              {cta.secondary}
            </Link>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="link label text-fg">
                <DownloadIcon width={14} height={14} /> Résumé
              </a>
            )}
          </div>
        </div>

        {/* Proof row */}
        <dl className="animate-fade-up grid grid-cols-2 border-t border-line lg:grid-cols-4" style={d(440)}>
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
      </div>
    </section>
  );
}
