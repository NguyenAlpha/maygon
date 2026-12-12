import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brand, contact, siteUrl } from "@/content/site";

// Ảnh hiện khi chia sẻ link qua Zalo, Facebook (Open Graph), 1200x630.
// Font TTF riêng vì ImageResponse không đọc được woff2 của next/font. Giấy phép: src/assets/fonts/OFL.txt.

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src/assets/fonts");
const fonts = Promise.all([
  readFile(join(fontDir, "BeVietnamPro-Bold.ttf")),
  readFile(join(fontDir, "BeVietnamPro-Medium.ttf")),
]);

// Monogram MG (cùng hình với src/app/icon.svg), màu nền sáng.
const mark = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#0f172a" fill-rule="evenodd" d="M15 35.29L21 23.96L21 11.13L15 22.47L5.82 5.12L3 5.82L3 39.88L9 39.88L9 23.96Z"/><path fill="#0fc259" fill-rule="evenodd" d="M42 8.88L21 8.88L21 42.88L45 42.88L45 23.88L33 23.88L33 29.88L39 29.88L39 36.88L27 36.88L27 14.88L42 14.88Z"/></svg>',
).toString("base64")}`;

export async function renderOgImage({
  eyebrow,
  title,
  lead,
  titleSize = 60,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  titleSize?: number;
}) {
  const [bold, medium] = await fonts;
  const domain = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          fontFamily: "Be Vietnam Pro",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "64px 72px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse chỉ nhận thẻ img */}
            <img src={mark} width={64} height={64} alt="" />
            <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
              <span>Máy&nbsp;</span>
              <span style={{ color: "#0fc259" }}>Gọn</span>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 48, fontSize: 28, fontWeight: 500, color: "#08853c" }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: titleSize, fontWeight: 700, lineHeight: 1.15 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 30, fontWeight: 500, color: "#475569" }}>
            {lead}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "28px 72px",
            background: "#0fc259",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          <span>Khám máy miễn phí · Zalo {contact.phoneDisplay}</span>
          <span>{domain}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Be Vietnam Pro", data: bold, weight: 700, style: "normal" },
        { name: "Be Vietnam Pro", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}

export const ogAlt = `${brand.name} — ${brand.tagline}`;
