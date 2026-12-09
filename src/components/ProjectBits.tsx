import { typeLabel, type Project } from "@/data/projects";

/* Type badge: "Live client site", "Demo build" or "Team project (NDA)". Digital X is Aimen's employer, so it reads "Live site". */
export function TypeBadge({ project }: { project: Project }) {
  const text = project.slug === "digital-x" ? "Live site" : typeLabel[project.type];
  return (
    <span className="badge">
      {project.type === "live" && <span className="size-1.5 bg-accent" aria-hidden="true" />}
      {text}
    </span>
  );
}

export function StackChips({ stack, limit }: { stack: string[]; limit?: number }) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const more = stack.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {shown.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
      {more > 0 && <li className="chip">+{more}</li>}
    </ul>
  );
}
