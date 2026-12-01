import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Social preview card, generated at build time. Matches the site's editorial system. */
export default function OpengraphImage() {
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
          border: "1px solid rgba(244,244,240,0.2)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 2, color: "#8c8c86", textTransform: "uppercase" }}>
          <span>{profile.availability} · {profile.workMode}</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 500, letterSpacing: -6, lineHeight: 0.95 }}>{profile.name}</div>
          <div style={{ fontSize: 56, color: "#8c8c86", marginTop: 12, letterSpacing: -2 }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#8c8c86" }}>
          <div style={{ width: 10, height: 10, background: "#3d7bff" }} />
          <span>Web · Mobile · SaaS</span>
        </div>
      </div>
    ),
    size,
  );
}
