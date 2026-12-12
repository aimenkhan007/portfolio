"use client";

import Link from "next/link";
import { useState } from "react";
import {
  categoriesInUse,
  categoryLabel,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import ProjectMedia from "./ProjectMedia";
import { StackChips, TypeBadge } from "./ProjectBits";
import { ArrowUpRightIcon } from "./Icons";

/* Set to true to show the category filter chips above the grid again. */
export const SHOW_FILTERS = false;

/*
  Filter chips + cards. Filtering is client-side, so there is no page reload.
  "All" leaves out the featured projects (they have their own cards above); a category
  filter searches every project, featured included, so no chip comes up empty.
  With SHOW_FILTERS off the grid is always "All", so a featured project never repeats.
*/
export default function ProjectGrid({
  projects,
  featuredSlugs,
}: {
  projects: Project[];
  featuredSlugs: string[];
}) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible =
    filter === "all"
      ? projects.filter((p) => !featuredSlugs.includes(p.slug))
      : projects.filter((p) => p.category.includes(filter));
  const options: (ProjectCategory | "all")[] = ["all", ...categoriesInUse];

  return (
    <>
      {SHOW_FILTERS && (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {options.map((c) => {
            const active = c === filter;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`filter ${active ? "is-active" : ""}`}
              >
                {c === "all" ? "All" : categoryLabel[c]}
              </button>
            );
          })}
        </div>
      )}

      {SHOW_FILTERS && (
        <p className="sr-only" aria-live="polite">
          Showing {visible.length}{" "}
          {visible.length === 1 ? "project" : "projects"}
        </p>
      )}

      {/* key remounts the list so cards fade in again after a filter change */}
      <ul key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <li
            key={project.slug}
            className="animate-fade-up"
            style={
              { "--delay": `${Math.min(i, 6) * 60}ms` } as React.CSSProperties
            }
          >
            <Link
              href={`/projects/${project.slug}`}
              className="card group flex h-full flex-col"
            >
              <div className="p-3 pb-0">
                <ProjectMedia
                  project={project}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <TypeBadge project={project} />
                <h3 className="mt-3 flex items-start justify-between gap-3 text-lg font-medium tracking-tight text-fg">
                  {project.title}
                  <ArrowUpRightIcon
                    width={16}
                    height={16}
                    className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.oneLiner}
                </p>
                <div className="mt-5">
                  <StackChips stack={project.stack} limit={4} />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="text-muted">No projects in this category yet.</p>
      )}
    </>
  );
}
