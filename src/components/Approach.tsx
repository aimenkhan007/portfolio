import { approach } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { CodeIcon, PenIcon, PlugIcon, RocketIcon, SearchIcon, TestIcon } from "./Icons";

const icons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  search: SearchIcon,
  pen: PenIcon,
  code: CodeIcon,
  plug: PlugIcon,
  test: TestIcon,
  rocket: RocketIcon,
};

export default function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="05 — How I work"
      title="From idea to working software."
      lead="A clear process keeps projects predictable: you always know what's being built, why, and what ships next."
      split
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {approach.map((step, i) => {
          const Icon = icons[step.icon] ?? CodeIcon;
          return (
            <Reveal as="li" key={step.title} delay={i * 70} className="panel panel-hover relative rounded-xl p-5">
              <div className="flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-accent/10 text-accent">
                  <Icon width={18} height={18} />
                </span>
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-semibold text-fg">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
