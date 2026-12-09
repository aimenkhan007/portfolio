import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProject, projects, typeLabel } from "@/data/projects";
import { profile, site } from "@/data/profile";

export const alt = "Project by Aimen Khan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/*
  Reads the project's cover from /public and inlines it, so the card shows the real screenshot.
  The card renderer can't decode WebP, so for a .webp cover it uses the JPEG saved beside it
  as <name>.og.jpg (e.g. 01-dispatch-board.og.jpg). PNG and JPEG covers are used directly.
*/
async function coverDataUrl(src: string | null | undefined) {
  if (!src) return null;
  const path = src.endsWith(".webp") ? src.replace(/\.webp$/, ".og.jpg") : src;
  try {
    const file = await readFile(join(process.cwd(), "public", path));
    const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
    return `data:${type};base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

/* Social card for a project page: the cover screenshot on the right, title and type on the left. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  const title = project?.title ?? profile.name;
  const type = project ? (project.slug === "digital-x" ? "Live site" : typeLabel[project.type]) : "";
  const first = project?.images[0];
  const cover = await coverDataUrl(first?.src);
  /* Keep the screenshot's proportions when known; otherwise crop to 16:10 from the top. */
  const coverH = first?.width && first?.height ? Math.round((632 * first.height) / first.width) : 395;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a", color: "#f4f4f0", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 56, width: cover ? 520 : 1200 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: "#a3a39c", textTransform: "uppercase" }}>{type}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: cover ? 76 : 104, fontWeight: 500, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
            {project && (
              <div style={{ fontSize: cover ? 24 : 32, color: "#a3a39c", marginTop: 20, lineHeight: 1.35 }}>
                {project.stack.slice(0, 4).join(" · ")}
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, color: "#a3a39c" }}>
            <div style={{ width: 10, height: 10, background: "#3d7bff" }} />
            <span>{profile.name}</span>
            <span style={{ color: "#6b6b66" }}>{site.url.replace(/^https?:\/\//, "")}</span>
          </div>
        </div>
        {cover && (
          <div style={{ display: "flex", alignItems: "center", flex: 1, paddingRight: 48 }}>
            <img src={cover} alt="" width={632} height={coverH} style={{ border: "1px solid rgba(244,244,240,0.2)", objectFit: "cover", objectPosition: "top" }} />
          </div>
        )}
      </div>
    ),
    size,
  );
}
