import { ImageResponse } from "next/og";

export const alt = "Camila Brito, designer gráfica";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8d2cc",
          color: "#1a1617",
          padding: "76px 84px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 148, fontWeight: 700, lineHeight: 1, letterSpacing: -6 }}>
            Camila Brito,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 148,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -6,
              color: "#c4302f",
            }}
          >
            designer gráfica.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#4a4143" }}>
          Identidade visual, social media e design editorial
        </div>
      </div>
    ),
    { ...size }
  );
}
