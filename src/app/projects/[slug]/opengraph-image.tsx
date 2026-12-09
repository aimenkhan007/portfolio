import { ImageResponse } from "next/og";
import { getProject, projects, typeLabel } from "@/data/projects";
import { profile, site } from "@/data/profile";

export const alt = "Project by Aimen Khan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/* Social card for a project page: title, one-liner, type and stack. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  const title = project?.title ?? profile.name;
  const type = project ? (project.slug === "digital-x" ? "Live site" : typeLabel[project.type]) : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#0a0a0a",
          color: "#f4f4f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2, color: "#a3a39c", textTransform: "uppercase" }}>
          <span>{type}</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 500, letterSpacing: -5, lineHeight: 1 }}>{title}</div>
          {project && <div style={{ fontSize: 32, color: "#a3a39c", marginTop: 24, lineHeight: 1.35, maxWidth: 1000 }}>{project.oneLiner}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#a3a39c" }}>
          <div style={{ width: 10, height: 10, background: "#3d7bff" }} />
          <span>{project ? project.stack.slice(0, 5).join(" · ") : ""}</span>
          <span style={{ marginLeft: "auto" }}>{profile.name}</span>
        </div>
      </div>
    ),
    size,
  );
}
