import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Social preview card, generated at build time. Matches the site's dark navy system. */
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
          padding: 72,
          background: "radial-gradient(70% 60% at 50% -10%, rgba(91,140,255,0.28), rgba(7,10,18,0) 70%), #070a12",
          color: "#e8ecf4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#8d97ab" }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#34d399" }} />
          {profile.availability} · {profile.workMode}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#5b8cff", marginTop: 14, letterSpacing: -1 }}>{profile.role}</div>
          <div style={{ fontSize: 26, color: "#8d97ab", marginTop: 30, maxWidth: 940, lineHeight: 1.4 }}>{profile.descriptor}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8d97ab" }}>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
          <span>Web · Mobile · SaaS</span>
        </div>
      </div>
    ),
    size,
  );
}
