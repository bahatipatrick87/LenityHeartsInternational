import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "src/assets/brand/lho-logo.png"), "base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 72,
          color: "white",
          background: "radial-gradient(900px 500px at 100% 0%, rgba(60,209,122,0.35), transparent 60%), #0f2c55",
        }}
      >
        <img src={logo} width={440} height={432} alt="" style={{ borderRadius: 36, boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.75 }}>{site.name}</div>
          <div style={{ marginTop: 20, fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{site.tagline}</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#3cd17a" }}>{site.motto}</div>
        </div>
      </div>
    ),
    size,
  );
}
