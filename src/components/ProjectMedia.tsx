import Image from "next/image";
import type { Project, ProjectImage } from "@/data/projects";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

type Props = {
  project: Project;
  image?: ProjectImage;
  sizes: string;
  priority?: boolean;
  /* Play project.links.video (muted, looping) instead of the image when one is set. */
  allowVideo?: boolean;
};

/*
  A screenshot in a browser frame (or a phone frame when image.phone is set).
  When the screenshot hasn't been added yet (src: null) it renders a clearly
  marked placeholder instead of an invented image.
*/
export default function ProjectMedia({ project, image = project.images[0], sizes, priority = false, allowVideo = false }: Props) {
  const video = allowVideo ? project.links.video : undefined;
  /* Use the screenshot's own proportions when known, so nothing is cropped. */
  const ratio = image?.width && image?.height ? { aspectRatio: `${image.width} / ${image.height}` } : undefined;
  const screen = (
    <div className={`relative overflow-hidden bg-surface-2 ${ratio ? "" : image?.phone ? "aspect-[9/19]" : "aspect-[16/10]"}`} style={ratio}>
      {video ? (
        <video
          className="absolute inset-0 size-full object-cover object-top"
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={image?.alt ?? `${project.title} demo video`}
        />
      ) : image?.src ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="cover-zoom object-cover object-top" />
      ) : (
        <div className="placeholder absolute inset-0 grid place-items-center p-6 text-center" role="img" aria-label={`${image?.alt ?? project.title} (screenshot to be added)`}>
          <div>
            <p className="label text-fg">Screenshot to be added</p>
            <p className="mt-2 font-mono text-xs text-muted">{image?.alt ?? project.title}</p>
          </div>
        </div>
      )}
    </div>
  );

  if (image?.phone) {
    return <div className="phone mx-auto w-full max-w-[15rem]">{screen}</div>;
  }

  return (
    <div className="window min-w-0">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="truncate">{project.links.live ? host(project.links.live) : project.title}</span>
      </div>
      {screen}
    </div>
  );
}
