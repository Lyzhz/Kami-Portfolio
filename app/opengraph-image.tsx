import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Camila Brito, design gráfico";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const star = await readFile(join(process.cwd(), "public/brand/star-cat-yellow.png"));
  const starSrc = `data:image/png;base64,${star.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#4f4086",
          color: "#ffffff",
          padding: "76px 84px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={starSrc}
          width={240}
          height={229}
          alt=""
          style={{ position: "absolute", right: 72, bottom: 48, transform: "rotate(-12deg)" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, lineHeight: 1, letterSpacing: -5 }}>
            Camila Brito,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -5,
              color: "#e2b540",
            }}
          >
            design gráfico.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "rgba(255,255,255,0.82)" }}>
          Identidade visual, social media e design editorial
        </div>
      </div>
    ),
    { ...size }
  );
}
