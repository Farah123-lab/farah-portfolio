import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Built once, ahead of time (needed for the GitHub Pages copy)
export const dynamic = "force-static";

/* The preview image shown when your link is shared on LinkedIn, WhatsApp, etc. */
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "#07090c",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(242,169,59,0.25), transparent 50%)",
          color: "#ecebe6",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#8d939a" }}>
          PORTFOLIO · {site.location.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#f6c77a" }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", height: 4, width: 160, background: "#f2a93b" }} />
      </div>
    ),
    { ...size },
  );
}
