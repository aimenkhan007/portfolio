import Link from "next/link";
import { capabilities } from "@/data/profile";
import { getProject } from "@/data/projects";
import Section from "./Section";
import Reveal from "./Reveal";

/* The services, each linked to the published projects that show that kind of work. */
export default function Capabilities() {
  return (
    <Section
      id="capabilities"
      index="02"
      label="What I build"
      title="Software for real businesses, end to end."
      lead="From the first screen to the database and the deployment, these are the kinds of products I take from idea to production."
      flush
    >
      <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c, i) => {
          const examples = (c.projects ?? []).map(getProject).filter((p) => p !== undefined);
          return (
            <Reveal
              as="li"
              key={c.title}
              delay={Math.min(i, 8) * 60}
              className={`cell flex min-h-[13rem] flex-col justify-between p-5 sm:p-6 ${i % 4 === 3 ? "lg:border-r-0" : ""} ${i % 2 === 1 ? "sm:border-r-0 lg:border-r" : ""}`}
            >
              <span className="index">({String(i + 1).padStart(2, "0")})</span>
              <div>
                <h3 className="font-medium tracking-tight text-fg">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                {examples.length > 0 && (
                  <p className="label mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    <span>See:</span>
                    {examples.map((p) => (
                      <Link key={p.slug} href={`/projects/${p.slug}`} className="link text-fg">
                        {p.title}
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
