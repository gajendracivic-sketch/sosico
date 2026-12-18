import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "SOSICO Sports Flooring — manufacturer of court, track and indoor sports surfaces in India, serving India & Dubai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [logo, photo] = await Promise.all([
    readFile(join(process.cwd(), "public/sosico-logo.png")),
    readFile(join(process.cwd(), "public/images/pickleball.jpg")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0b132b" }}>
        <img src={photoSrc} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.45 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #0b132b 35%, rgba(11,19,43,0.3))" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "64px 72px", color: "white", width: "100%" }}>
          <div style={{ display: "flex", background: "white", borderRadius: 18, padding: "14px 22px", alignSelf: "flex-start" }}>
            <img src={logoSrc} alt="" height={92} width={310} />
          </div>
          <div style={{ marginTop: 56, fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 820 }}>Sports Flooring Manufacturer</div>
          <div style={{ marginTop: 18, fontSize: 30, color: "#cbd5e1", maxWidth: 820 }}>
            Pickleball · Tennis · Basketball courts · Running tracks · Indoor PU · EPDM
          </div>
          <div style={{ marginTop: "auto", display: "flex", gap: 16, fontSize: 26, color: "#7cb342", fontWeight: 700 }}>
            INDIA · DUBAI / UAE · EXPORTS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
