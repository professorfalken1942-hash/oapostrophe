import { ImageResponse } from "next/og";

export const alt = "Oapostrophe: Enterprise-quality design. Personal attention. Independent digital studio, Syracuse, NY.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#faf9f6", color: "#121212", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="50" fill="#121212" />
            <circle cx="50" cy="50" r="30" fill="#faf9f6" />
            <path fill="#121212" d="M50.5 34.5a8 8 0 0 1 8 8c0 9.6-6.4 18.6-15.2 24.4l-1.8-2.3c5.6-4.6 8.6-9.6 9.3-14.3a8 8 0 1 1-.3-15.8z" />
          </svg>
          <span style={{ fontSize: 40 }}>oapostrophe</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>Enterprise-quality design.</span>
          <span style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2, color: "#0070ad" }}>Personal attention.</span>
        </div>
        <span style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", fontFamily: "sans-serif", color: "#5f5e59" }}>Independent digital studio · Syracuse, NY</span>
      </div>
    ),
    size,
  );
}
