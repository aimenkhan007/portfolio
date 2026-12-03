import Image from "next/image";
import { projects, type Project } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

const pad = (n: number) => String(n).padStart(2, "0");
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/* Browser-window mockup around a project cover. */
export function Window({ project, url, sizes, priority = false }: { project: Project; url: string; sizes: string; priority?: boolean }) {
  return (
    <div className="window min-w-0">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="truncate">{host(url)}{url.includes("/portfolio/") ? new URL(url).pathname : ""}</span>
        <span className="hidden sm:inline">{project.badge === "Live" ? "200 OK" : project.kind === "app" ? "mobile app" : "software"}</span>
      </div>
      <div className="wipe relative aspect-[16/10] overflow-hidden bg-surface-2">
        {project.image && (
          <Image src={project.image} alt={`${project.title} screenshot`} fill priority={priority} sizes={sizes} className="cover-zoom desat object-cover object-top" />
        )}
      </div>
    </div>
  );
}

/*
  Live products as a sticky horizontal showcase. On wide screens with scroll-
  timeline support the section pins and the track slides sideways as you
  scroll; otherwise the slides simply stack.
*/
export default function Showcase() {
  const live = projects.filter((p) => p.live);
  return (
    <div
      className="showcase border-t border-line"
      /* The track is as wide as one slide; slides overflow it, so the shift is (n - 1) slide widths. */
      style={{ "--n": live.length, "--shift": `${-(live.length - 1) * 100}%` } as React.CSSProperties}
    >
      <div className="showcase-sticky">
        <div className="showcase-track">
          {live.map((project, i) => (
            <article key={project.title} className="showcase-slide group min-w-0" data-cursor="View">
              <div className="grid h-full items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col lg:col-span-5">
                  <p className="label flex items-center gap-3">
                    <span className="index">({pad(i + 1)})</span>
                    <span>Live · Website</span>
                    <span className="inline-flex items-center gap-1.5 text-fg">
                      <span className="size-1.5 bg-accent" aria-hidden="true" /> In production
                    </span>
                  </p>
                  <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl">{project.title.split(" — ")[0]}</h3>
                  {project.title.includes(" — ") && <p className="mt-2 text-lg text-muted">{project.title.split(" — ")[1]}</p>}
                  <p className="mt-6 max-w-md leading-relaxed text-muted">{project.description}</p>
                  <p className="mt-6 font-mono text-[11px] leading-relaxed text-muted">
                    {project.tags.map((tag, t) => (
                      <span key={tag}>
                        {t > 0 && <span className="mx-1.5 text-line-strong">/</span>}
                        {tag}
                      </span>
                    ))}
                  </p>
                  <div className="mt-8">
                    <a href={project.live!} target="_blank" rel="noreferrer" className="btn btn-primary">
                      Visit live site <ArrowUpRightIcon width={13} height={13} />
                    </a>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <Window project={project} url={project.live!} sizes="(min-width: 1024px) 760px, 100vw" priority={i === 0} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="showcase-progress" aria-hidden="true">
          <span className="label">{pad(1)}</span>
          <span className="showcase-progress-track"><span className="showcase-progress-bar" /></span>
          <span className="label">{pad(live.length)}</span>
        </div>
      </div>
    </div>
  );
}
