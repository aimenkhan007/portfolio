import Image from "next/image";
import { about, cta, profile } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        {/* Profile card */}
        <Reveal as="aside" delay={120} className="panel self-start rounded-xl p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-4">
            {profile.avatar && (
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                width={192}
                height={192}
                className="size-16 shrink-0 rounded-full object-cover ring-1 ring-line-strong"
              />
            )}
            <div className="min-w-0">
              <p className="text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
              <p className="text-sm text-muted">{profile.role}</p>
            </div>
          </div>

          <dl className="mt-6 divide-y divide-line border-y border-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-sm">
                <dt className="font-mono text-xs leading-6 tracking-wide text-muted uppercase">{f.label}</dt>
                <dd className="text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>

          <a href="#contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
            {cta.secondary}
            <ArrowRightIcon width={16} height={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
