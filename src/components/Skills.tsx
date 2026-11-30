import { skills } from "@/data/profile";
import Section from "./Section";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 — Skills"
      title="The tools I reach for."
      lead="A full-stack toolkit, from the browser to the database and the infrastructure in between."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, gi) => (
          <div
            key={group.title}
            className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
            data-reveal
          >
            <p className="mb-4 font-mono text-xs text-accent">0{gi + 1}</p>
            <h3 className="mb-4 text-lg font-semibold text-fg">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-sm text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
