"use client";

import { useState } from "react";
import { projectKinds, projects, type Project, type ProjectKind } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";
import { Window } from "./Showcase";

/* The non-live projects (software, SaaS and apps delivered through Digital X). */
const dxProjects = projects.filter((p) => !p.live);
const kinds = projectKinds.filter((k) => k.id === "all" || dxProjects.some((p) => p.kind === k.id));
const kindLabel = Object.fromEntries(projectKinds.map((k) => [k.id, k.label])) as Record<string, string>;
const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectsGrid() {
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const visible = kind === "all" ? dxProjects : dxProjects.filter((p) => p.kind === kind);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <p className="label">— Software, SaaS &amp; apps via Digital X</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2" role="tablist" aria-label="Project type">
          {kinds.map((k) => {
            const active = k.id === kind;
            const count = k.id === "all" ? dxProjects.length : dxProjects.filter((p) => p.kind === k.id).length;
            return (
              <button
                key={k.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKind(k.id)}
                className={`label inline-flex items-center gap-2 py-1 transition-colors hover:text-fg ${active ? "text-fg" : ""}`}
              >
                {k.label}
                <span className={active ? "text-accent" : "text-line-strong"}>{pad(count)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* key={kind} remounts the grid so cards animate in on every filter change */}
      <div key={kind} className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={project.title} project={project} n={projects.indexOf(project) + 1} index={i} />
        ))}
      </div>
    </>
  );
}

function ProjectCard({ project, n, index }: { project: Project; n: number; index: number }) {
  return (
    <article
      className="group animate-fade-up flex min-w-0 flex-col bg-canvas"
      data-cursor="View"
      style={{ "--delay": `${Math.min(index, 8) * 60}ms` } as React.CSSProperties}
    >
      <div className="min-w-0 p-3 pb-0 sm:p-4 sm:pb-0">
        <Window project={project} url={project.more?.href ?? "https://digitalx-ai.com"} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-accent">({pad(n)})</span>
          <span>{kindLabel[project.kind]}</span>
          {project.badge && <span className="text-fg">{project.badge}</span>}
        </p>
        <h3 className="mt-2.5 text-lg font-medium tracking-tight text-fg">{project.title}</h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-muted">
          {project.tags.slice(0, 4).map((tag, t) => (
            <span key={tag}>
              {t > 0 && <span className="mx-1.5 text-line-strong">/</span>}
              {tag}
            </span>
          ))}
        </p>
        {project.more && (
          <a href={project.more.href} target="_blank" rel="noreferrer" className="link label mt-5 w-fit hover:text-fg">
            {project.more.label} <ArrowUpRightIcon width={13} height={13} />
          </a>
        )}
      </div>
    </article>
  );
}
