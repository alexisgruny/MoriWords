import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

// Aperçu du lien partagé avec un score (« MoriWords · Défi du jour n°… ») :
// il invite à jouer, sans dévoiler les questions du jour.
export const alt = "Défi du jour MoriWords : 10 questions de japonais, un score à partager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SQUARES = ["#3f9142", "#3f9142", "#3f9142", "#cd2d1c", "#3f9142", "#3f9142", "#3f9142", "#3f9142", "#cd2d1c", "#3f9142"];

export default async function Image() {
  const icon = await readFile(join(process.cwd(), "public/icons/icon-512.png"));
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
          padding: "0 90px",
          background: "#f5f5f1",
          color: "#1f2328",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img>. */}
          <img src={iconSrc} width={110} height={110} alt="" style={{ borderRadius: 26 }} />
          <div style={{ fontSize: 48, fontWeight: 800 }}>MoriWords</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 800 }}>Défi du jour</div>
        <div style={{ display: "flex", gap: 14 }}>
          {SQUARES.map((color, index) => (
            <div key={index} style={{ width: 74, height: 74, borderRadius: 14, background: color }} />
          ))}
        </div>
        <div style={{ fontSize: 36, color: "#cd2d1c" }}>10 questions de japonais en français · Et toi, combien ?</div>
      </div>
    ),
    size,
  );
}
