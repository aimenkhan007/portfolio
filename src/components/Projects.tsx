import Link from "next/link";
import { featuredProjects, projects, type Project } from "@/data/projects";
import Section from "./Section";
import ProjectMedia from "./ProjectMedia";
import ProjectGrid from "./ProjectGrid";
import { StackChips, TypeBadge } from "./ProjectBits";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

/* The grid of non-featured projects (the live client sites) first, then the featured demo builds as large cards. */
export default function Projects() {
  return (
    <Section id="work" index="03" label="Selected work" title="Products and systems I've helped build and ship." lead="Live client sites and my own demo builds. Open any project for the problem, my role and the technical decisions behind it.">
      <h3 className="label mb-5">Live client sites</h3>
      <ProjectGrid projects={projects} featuredSlugs={featuredProjects.map((p) => p.slug)} />
      <h3 className="label mb-5 mt-16">Demo builds</h3>
      <div className="grid gap-8">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.slug} project={p} first={i === 0} />
        ))}
      </div>
    </Section>
  );
}

function FeaturedCard({ project: f, first }: { project: Project; first: boolean }) {
  const titleId = `featured-${f.slug}`;
  return (
    <article className="card grid gap-0 lg:grid-cols-12" aria-labelledby={titleId}>
      <div className="p-3 lg:col-span-7 lg:p-4">
        <ProjectMedia project={f} sizes="(min-width: 1024px) 680px, 100vw" priority={first} allowVideo />
      </div>
      <div className="flex flex-col p-5 sm:p-8 lg:col-span-5">
        <p className="label flex items-center gap-3">
          {first && (
            <>
              <span className="index">Featured</span>{" "}
            </>
          )}
          <TypeBadge project={f} />
        </p>
        <h4 id={titleId} className="mt-5 text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl">
          {f.title}
        </h4>
        <p className="mt-4 leading-relaxed text-muted">{f.oneLiner}</p>
        <div className="mt-6">
          <StackChips stack={f.stack} limit={6} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          {f.links.live && (
            <a href={f.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">
              {f.type === "demo" && !f.links.demos?.length ? "Try live demo" : "Visit live site"} <ArrowUpRightIcon width={13} height={13} />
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
  );
}
