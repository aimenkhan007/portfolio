import Image from "next/image";
import { about, cta, profile } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

export default function About() {
  return (
    <Section id="about" index="01" label="About" title={about.heading}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7 lg:col-start-5">
          {about.paragraphs.map((p, i) =>
            i === 0 ? (
              <p key={p} className="words text-xl leading-relaxed sm:text-2xl">
                {p.split(" ").map((word, w) => (
                  <span key={w} className="w" style={{ "--i": w } as React.CSSProperties}>
                    {word}{" "}
                  </span>
                ))}
              </p>
            ) : (
              <p key={p}>{p}</p>
            ),
          )}
        </Reveal>

        {/* Profile card: square portrait + facts table */}
        <Reveal as="aside" delay={120} className="panel self-start lg:col-span-4 lg:col-start-1 lg:row-start-1">
          <div className="flex items-center gap-4 border-b border-line p-5">
            {profile.avatar && (
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                width={192}
                height={192}
                className="size-16 shrink-0 object-cover grayscale"
              />
            )}
            <div className="min-w-0">
              <p className="font-medium tracking-tight text-fg">{profile.name}</p>
              <p className="label mt-1">{profile.role}</p>
            </div>
          </div>
          <dl>
            {about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line px-5 py-3 text-sm">
                <dt className="label pt-0.5">{f.label}</dt>
                <dd className="text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <a href="#contact" className="link label m-5 text-fg">
            {cta.secondary} <ArrowRightIcon width={14} height={14} />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
