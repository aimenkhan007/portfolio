import { capabilities } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { CartIcon, ChartIcon, GlobeIcon, LayersIcon, PlugIcon, ServerIcon, SmartphoneIcon, WorkflowIcon } from "./Icons";

const icons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  layers: LayersIcon,
  globe: GlobeIcon,
  cart: CartIcon,
  smartphone: SmartphoneIcon,
  chart: ChartIcon,
  plug: PlugIcon,
  server: ServerIcon,
  workflow: WorkflowIcon,
};

export default function Capabilities() {
  return (
    <Section
      id="capabilities"
      eyebrow="02 — What I build"
      title="Software for real businesses, end to end."
      lead="From the first screen to the database and the deployment pipeline, these are the kinds of products I take from idea to production."
      split
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c, i) => {
          const Icon = icons[c.icon] ?? LayersIcon;
          return (
            <Reveal as="li" key={c.title} delay={Math.min(i, 8) * 70} className="panel panel-hover group rounded-xl p-6">
              <span className="grid size-10 place-items-center rounded-lg border border-line bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
                <Icon width={20} height={20} />
              </span>
              <h3 className="mt-5 font-semibold text-fg">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
