"use client";

import Image from "next/image";
import { useState } from "react";
import { projectKinds, projects, type Project, type ProjectKind } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

const kindLabel = Object.fromEntries(projectKinds.map((k) => [k.id, k.label])) as Record<string, string>;

export default function ProjectsGrid() {
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const visible = kind === "all" ? projects : projects.filter((p) => p.kind === kind);

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Project type">
        {projectKinds.map((k) => {
          const active = k.id === kind;
          const count = k.id === "all" ? projects.length : projects.filter((p) => p.kind === k.id).length;
          return (
            <button
              key={k.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setKind(k.id)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition-colors ${
                active
                  ? "border-accent/60 bg-accent/15 text-fg"
                  : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {k.label}
              <span className={`font-mono text-xs ${active ? "text-accent" : "text-muted/70"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* key={kind} remounts the grid so cards animate in on every filter change.
          Layout: first card featured full-width, next two half-width, the rest in thirds. */}
      <div key={kind} className="grid gap-5 lg:grid-cols-6">
        {visible.map((project, i) =>
          i === 0 ? (
            <FeaturedCard key={project.title} project={project} />
          ) : (
            <ProjectCard key={project.title} project={project} index={i} wide={i <= 2} />
          ),
        )}
      </div>
    </>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-wide text-muted uppercase">
      <span className="text-accent">{kindLabel[project.kind]}</span>
      {project.badge && (
        <>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            {project.badge === "Live" && <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />}
            {project.badge}
          </span>
        </>
      )}
    </p>
  );
}

function Tags({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.live && !project.more) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-1 text-accent">
          Visit live site
          <ArrowUpRightIcon width={16} height={16} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      )}
      {project.more && (
        <a
          href={project.more.href}
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
        >
          {project.more.label}
          <ArrowUpRightIcon width={16} height={16} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      )}
    </div>
  );
}

function Cover({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  const [from, to] = project.gradient ?? ["#5b8cff", "#7c6cff"];
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-2">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes={sizes}
          className="cover-zoom object-cover object-top"
        />
      ) : (
        <div className="cover-zoom absolute inset-0" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} aria-hidden="true" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 to-transparent" aria-hidden="true" />
    </div>
  );
}

/* Full-width card: image on the left, story on the right. */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="panel panel-hover group animate-fade-up grid overflow-hidden rounded-xl lg:col-span-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
        <Cover project={project} sizes="(min-width: 1024px) 640px, 100vw" priority />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <Meta project={project} />
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg">{project.title}</h3>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{project.description}</p>
        <Tags tags={project.tags} className="mt-6" />
        <Links project={project} />
      </div>
    </article>
  );
}

function ProjectCard({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  return (
    <article
      className={`panel panel-hover group animate-fade-up flex flex-col overflow-hidden rounded-xl ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
      style={{ "--delay": `${Math.min(index, 8) * 60}ms` } as React.CSSProperties}
    >
      <div className="aspect-[16/10]">
        <Cover project={project} sizes={wide ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 370px, 100vw"} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Meta project={project} />
        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-fg">{project.title}</h3>
        <p className={`mt-3 flex-1 text-sm leading-relaxed text-muted ${wide ? "" : "line-clamp-3"}`}>{project.description}</p>
        <Tags tags={project.tags.slice(0, wide ? 6 : 4)} className="mt-5" />
        <Links project={project} />
      </div>
    </article>
  );
}
