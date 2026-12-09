import Link from "next/link";
import { featuredProject, projects } from "@/data/projects";
import Section from "./Section";
import ProjectMedia from "./ProjectMedia";
import ProjectGrid from "./ProjectGrid";
import { StackChips, TypeBadge } from "./ProjectBits";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

/* Featured project as a large card, then every other published project in a filterable grid. */
export default function Projects() {
  const f = featuredProject;

  return (
    <Section id="work" index="03" label="Selected work" title="Products and systems I've helped build and ship." lead="Live client sites and my own demo builds. Open any project for the problem, my role and the technical decisions behind it.">
      {/* Featured */}
      <article className="card mb-14 grid gap-0 lg:grid-cols-12" aria-labelledby="featured-title">
        <div className="p-3 lg:col-span-7 lg:p-4">
          <ProjectMedia project={f} sizes="(min-width: 1024px) 680px, 100vw" priority allowVideo />
        </div>
        <div className="flex flex-col p-5 sm:p-8 lg:col-span-5">
          <p className="label flex items-center gap-3">
            <span className="index">Featured</span>{" "}
            <TypeBadge project={f} />
          </p>
          <h3 id="featured-title" className="mt-5 text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl">
            {f.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{f.oneLiner}</p>
          <div className="mt-6">
            <StackChips stack={f.stack} limit={6} />
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            {f.links.live && (
              <a href={f.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                Try live demo <ArrowUpRightIcon width={13} height={13} />
              </a>
            )}
            {f.links.github && (
              <a href={f.links.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                View code <ArrowUpRightIcon width={13} height={13} />
              </a>
            )}
            <Link href={`/projects/${f.slug}`} className="link label text-fg">
              Case study <ArrowRightIcon width={13} height={13} />
            </Link>
          </div>
        </div>
      </article>

      <ProjectGrid projects={projects} featuredSlug={f.slug} />
    </Section>
  );
}
