import { ImageResponse } from "next/og";
export const alt = "SkillBridge | Plan your next career move";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "linear-gradient(120deg,#17123f,#4833a5)",
        color: "white",
        padding: 85,
      }}
    >
      <div style={{ fontSize: 52, color: "#99f6e4" }}>SkillBridge</div>
      <div style={{ fontSize: 88, marginTop: 60 }}>Plan your next career move</div>
      <div style={{ fontSize: 38, marginTop: 58 }}>Skills / Résumés / Job applications</div>
    </div>,
    size,
  );
}
