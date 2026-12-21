import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectMedia from "@/components/ProjectMedia";
import { StackChips, TypeBadge } from "@/components/ProjectBits";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { getProject, projects } from "@/data/projects";
import { profile, site } from "@/data/profile";

type Props = { params: Promise<{ slug: string }> };

/*
  Every published project is prerendered from generateStaticParams, so direct visits are
  static. Navigation is allowed to block (instant = false) rather than stream, so that
  notFound() for hidden or unknown slugs still answers with a real 404 status.
*/
export const instant = false;

/* Only published projects get a page; hidden ones and unknown slugs 404 via notFound(). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} — ${profile.name}`;
  return {
    title,
    description: project.oneLiner,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.oneLiner, url: `/projects/${project.slug}`, type: "article", siteName: profile.name },
    twitter: { card: "summary_large_image", title, description: project.oneLiner },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  /* Skip any image whose file isn't in /public yet, so a screenshot still to come never renders broken. */
  const images = project.images.filter((img) => !img.src || existsSync(join(process.cwd(), "public", img.src)));
  const [cover, ...rest] = images;
  /* With a video, the video fills the hero and the cover screenshot joins the gallery instead. */
  const gallery = project.links.video ? images : rest;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.oneLiner,
    url: `${site.url}/projects/${project.slug}`,
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    keywords: project.stack.join(", "),
    author: { "@type": "Person", name: profile.name, url: site.url },
  };

  return (
    <>
      <Header />
      <main id="main" className="flex-1 pt-14">
        <article className="frame">
          {/* Intro */}
          <header className="px-5 pt-10 pb-10 sm:px-8 lg:pt-16">
            <Link href="/#work" className="link label hover:text-fg">
              <span aria-hidden="true">←</span> All work
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TypeBadge project={project} />{" "}
              {project.year && <span className="label">{project.year}</span>}
            </div>
            <h1 className="mt-5 text-4xl font-medium tracking-[-0.04em] text-fg sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{project.oneLiner}</p>
            <ProjectLinks project={project} />
          </header>

          {/* Hero image */}
          <div className="border-t border-line p-3 sm:p-8">
            <ProjectMedia project={project} image={cover} sizes="(min-width: 1216px) 1150px, 100vw" priority allowVideo />
          </div>

          {/* Problem + role */}
          <div className="grid border-t border-line lg:grid-cols-2">
            <Block title="The problem">
              <p>{project.problem}</p>
            </Block>
            <Block title="My role" className="border-t border-line lg:border-t-0 lg:border-l">
              <p>{project.role}</p>
            </Block>
          </div>

          {project.features.length > 0 && (
            <Block title="Key features" className="border-t border-line">
              <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-2.5 size-1 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {project.decisions.length > 0 && (
            <Block title="Technical decisions" className="border-t border-line">
              <ol className="grid gap-8 lg:grid-cols-3">
                {project.decisions.map((d, i) => (
                  <li key={d}>
                    <span className="index">({String(i + 1).padStart(2, "0")})</span>
                    <p className="mt-3">{d}</p>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          {project.proof && (
            <Block title="Tested" className="border-t border-line">
              <p className="max-w-3xl">{project.proof}</p>
            </Block>
          )}

          {project.limits && (
            <div className="border-t border-line px-5 py-10 sm:px-8">
              <div className="panel max-w-3xl p-5 sm:p-6">
                <h2 className="label mb-3">Demo limits</h2>
                <p className="leading-relaxed text-fg/90">{project.limits}</p>
              </div>
            </div>
          )}

          {project.demoLogins && (
            <Block title={project.demoLogins.title ?? "Try it with a demo login"} className="border-t border-line">
              <dl className="grid max-w-3xl gap-x-8 gap-y-2 font-mono text-sm sm:grid-cols-[auto_1fr]">
                {project.demoLogins.accounts && project.demoLogins.accounts.length > 0 && (
                  <>
                    <dt className="label pt-0.5">Accounts</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-1.5">
                        {project.demoLogins.accounts.map((a) => (
                          <li key={a} className="chip text-fg">
                            {a}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </>
                )}
                <dt className="label pt-0.5">{project.demoLogins.passwordLabel ?? "Password"}</dt>
                <dd className="text-fg">{project.demoLogins.password}</dd>
              </dl>
              <p className="mt-4 text-sm text-muted">
                {project.demoLogins.note ?? "Fictional demo accounts. The data resets automatically every day."}
              </p>
            </Block>
          )}

          <Block title="Stack" className="border-t border-line">
            <StackChips stack={project.stack} />
          </Block>

          {/* Gallery: desktop screenshots full width, phone screenshots side by side */}
          {gallery.some((img) => !img.phone) && (
            <div className="grid gap-5 border-t border-line p-3 sm:p-8">
              {gallery
                .filter((img) => !img.phone)
                .map((img) => (
                  <ProjectMedia key={img.alt} project={project} image={img} sizes="(min-width: 1216px) 1150px, 100vw" />
                ))}
            </div>
          )}
          {gallery.some((img) => img.phone) && (
            <div className="flex flex-wrap justify-center gap-6 border-t border-line px-3 py-10 sm:gap-10 sm:px-8">
              {gallery
                .filter((img) => img.phone)
                .map((img) => (
                  <div key={img.alt} className="w-[min(15rem,42vw)]">
                    <ProjectMedia project={project} image={img} sizes="240px" />
                  </div>
                ))}
            </div>
          )}

          {project.note && (
            <Block title="About this project" className="border-t border-line">
              <p className="max-w-3xl text-muted">{project.note}</p>
            </Block>
          )}

          {/* Next project */}
          {next && next.slug !== project.slug && (
            <Link href={`/projects/${next.slug}`} className="group block border-t border-line px-5 py-10 transition-colors hover:bg-surface sm:px-8">
              <span className="label">Next project</span>
              <span className="mt-3 flex items-center gap-4 text-3xl font-medium tracking-tight text-fg sm:text-4xl">
                {next.title}
                <ArrowRightIcon width={24} height={24} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          )}
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

function Block({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={`px-5 py-10 sm:px-8 lg:py-14 ${className}`}>
      <h2 className="label mb-5">{title}</h2>
      <div className="max-w-none leading-relaxed text-fg/90">{children}</div>
    </section>
  );
}

function ProjectLinks({ project }: { project: NonNullable<ReturnType<typeof getProject>> }) {
  const { live, secondary, more = [], github, demos = [] } = project.links;
  if (!live && !secondary && more.length === 0 && !github && demos.length === 0) return null;
  /* With demo links: live web links (and code) on the first row, demo links on a labelled row beneath. */
  if (demos.length > 0) {
    return (
      <div className="mt-8 grid gap-5">
        <div>
          <p className="label mb-3">Live site</p>
          <div className="flex flex-wrap gap-3">
            <LinkButtons project={project} />
          </div>
        </div>
        <div>
          <p className="label mb-3">Demo</p>
          <div className="flex flex-wrap gap-3">
            {demos.map((d) => (
              <a key={d.href} href={d.href} target="_blank" rel="noreferrer" className="btn btn-secondary">
                {d.label} <ArrowUpRightIcon width={13} height={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <LinkButtons project={project} />
    </div>
  );
}

function LinkButtons({ project }: { project: NonNullable<ReturnType<typeof getProject>> }) {
  const { live, secondary, more = [], github, demos = [] } = project.links;
  return (
    <>
      {live && (
        <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary">
          {project.type === "demo" && demos.length === 0 ? "Try live demo" : "Visit live site"} <ArrowUpRightIcon width={13} height={13} />
        </a>
      )}
      {secondary && (
        <a href={secondary.href} target="_blank" rel="noreferrer" className="btn btn-secondary">
          {secondary.label} <ArrowUpRightIcon width={13} height={13} />
        </a>
      )}
      {more.map((m) => (
        <a key={m.href} href={m.href} target="_blank" rel="noreferrer" className="btn btn-secondary">
          <span>
            {m.label}
            {m.password && (
              <>
                {" "}
                · password: <span className="normal-case">{m.password}</span>
              </>
            )}
          </span>{" "}
          <ArrowUpRightIcon width={13} height={13} />
        </a>
      ))}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" className="btn btn-secondary">
          View code <ArrowUpRightIcon width={13} height={13} />
        </a>
      )}
    </>
  );
}
