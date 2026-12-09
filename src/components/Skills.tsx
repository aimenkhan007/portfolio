import { alsoWorkWith, skills } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

/* The stack, shown once. Only skills a published project or live site backs; the rest on one line. */
export default function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      label="Technology"
      title="The stack behind the work above."
      lead="Every item here is used in a project or live site on this page."
      flush
    >
      <div className="border-t border-line">
        {skills.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 50} className="grid gap-4 border-b border-line px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-start gap-4 lg:col-span-4">
              <span className="index">({String(gi + 1).padStart(2, "0")})</span>
              <h3 className="font-medium tracking-tight text-fg">{group.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5 lg:col-span-8">
              {group.items.map((item) => (
                <li key={item} className="chip text-fg">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
        {alsoWorkWith.length > 0 && (
          <p className="grid gap-4 px-5 py-6 text-sm text-muted sm:px-8 lg:grid-cols-12 lg:gap-8">
            <span className="label lg:col-span-4">Also work with</span>
            <span className="lg:col-span-8">{alsoWorkWith.join(", ")}</span>
          </p>
        )}
      </div>
    </Section>
  );
}
