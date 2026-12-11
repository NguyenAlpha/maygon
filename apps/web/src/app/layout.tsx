import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { brand } from "@/content/site";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description:
    "Khám riêng từng máy Windows, chỉ rõ từng vấn đề, dọn tận gốc những gì app tối ưu bỏ sót và gửi báo cáo trước – sau. Làm từ xa, khám máy miễn phí.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
