import { about } from "@/data/profile";
import Section from "./Section";
import { CheckIcon } from "./Icons";

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-lg text-muted" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {about.highlights.map((h) => (
            <li
              key={h.label}
              className="flex gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
              data-reveal
            >
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <CheckIcon width={14} height={14} />
              </span>
              <div>
                <p className="font-medium text-fg">{h.label}</p>
                <p className="text-sm text-muted">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
