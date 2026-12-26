import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "João Ryan, desenvolvedor web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (WhatsApp, LinkedIn etc.). */
export default async function OpenGraphImage() {
  const fonte = await readFile(join(process.cwd(), "assets/Gabarito-Bold.ttf"));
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
          background: "#784aeb",
          color: "#ffffff",
          fontFamily: "Gabarito",
        }}
      >
        <div style={{ fontSize: 104, letterSpacing: -3, lineHeight: 1.05 }}>Oi, eu sou o João Ryan. Faço sites, ferramentas e jogos.</div>
        <div style={{ display: "flex", fontSize: 38, color: "#fffdf0" }}>Desenvolvedor web em Moreno, PE</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Gabarito", data: fonte, weight: 700, style: "normal" }] },
  );
}
