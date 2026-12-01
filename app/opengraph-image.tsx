import { ImageResponse } from "next/og";

export const alt = "Yousan — software consulting and development for organizations adopting technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: "#0a0c09",
        color: "#f3f5ea",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px",
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", fontSize: 30, fontWeight: 700, gap: 20 }}>
        <div style={{ alignItems: "center", background: "#d6ff57", color: "#172000", display: "flex", height: 58, justifyContent: "center", width: 58 }}>Y</div>
        Yousan Software Studio
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ color: "#d6ff57", display: "flex", fontSize: 24, letterSpacing: 3, textTransform: "uppercase" }}>Software consulting &amp; development</div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 650, letterSpacing: -4, lineHeight: 1.02, maxWidth: 940 }}>Turn business needs into technology that works.</div>
      </div>
      <div style={{ color: "#aab0a1", display: "flex", fontSize: 24, justifyContent: "space-between" }}>
        <span>Thailand / Worldwide</span>
        <span>yousan-nim.com</span>
      </div>
    </div>,
    size,
  );
}
