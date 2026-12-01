import { skills } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

/* Spec-sheet rows: category on the left, items in a mono-separated list. */
export default function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      label="Technology"
      title="The engineering stack."
      lead="Organised the way a product is built: interface, mobile, backend, data and infrastructure, and the automation on top."
      flush
    >
      <div className="border-t border-line">
        {skills.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 50} className="grid gap-4 border-b border-line px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-start gap-4 lg:col-span-4">
              <span className="index">({String(gi + 1).padStart(2, "0")})</span>
              <h3 className="font-medium tracking-tight text-fg">{group.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-x-2 gap-y-2 font-mono text-xs text-muted lg:col-span-8">
              {group.items.map((item, i) => (
                <li key={item} className="flex items-center gap-2">
                  {i > 0 && <span className="text-line-strong" aria-hidden="true">/</span>}
                  <span className="transition-colors hover:text-fg">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
