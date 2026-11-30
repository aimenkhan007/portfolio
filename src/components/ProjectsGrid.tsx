"use client";

import Image from "next/image";
import { useState } from "react";
import { projectKinds, projects, type Project, type ProjectKind } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";
import Tilt from "./Tilt";

export default function ProjectsGrid() {
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const visible = kind === "all" ? projects : projects.filter((p) => p.kind === kind);

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project type">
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
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                active
                  ? "border-accent bg-accent text-on-accent shadow-md shadow-accent/25"
                  : "glass text-muted hover:border-accent/60 hover:text-fg"
              }`}
            >
              {k.label}
              <span className={`font-mono text-xs ${active ? "text-on-accent/70" : "text-muted/70"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* key={kind} remounts the grid so cards animate in on every filter change */}
      <div key={kind} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [from, to] = project.gradient ?? ["#6d5dfc", "#22d3ee"];
  return (
    <Tilt max={6} scale={1.02} className="animate-fade-up h-full" >
    <article
      className="group glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-accent/50"
      style={{ "--delay": `${Math.min(index, 8) * 60}ms` } as React.CSSProperties}
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
            style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
            aria-hidden="true"
          >
            <div className="grid-bg absolute inset-0 opacity-60" />
          </div>
        )}
        {project.badge && (
          <span className="absolute top-3 left-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
            {project.badge === "Live" && <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />}
            {project.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-fg">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm text-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-muted dark:bg-white/5">
              {tag}
            </li>
          ))}
        </ul>
        {(project.live || project.more) && (
          <div className="mt-6 flex items-center gap-4 text-sm font-medium">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accent hover:underline"
              >
                Visit site <ArrowUpRightIcon width={16} height={16} />
              </a>
            )}
            {project.more && (
              <a
                href={project.more.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
              >
                {project.more.label} <ArrowUpRightIcon width={16} height={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
    </Tilt>
  );
}
