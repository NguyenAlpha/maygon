import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { FloatingContact } from "@/components/contact";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { brand, siteUrl } from "@/content/site";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Khám riêng từng máy Windows, chỉ rõ từng vấn đề, dọn tận gốc những gì app tối ưu bỏ sót và gửi báo cáo trước – sau. Làm từ xa, khám máy miễn phí.",
  openGraph: {
    siteName: brand.name,
    locale: "vi_VN",
    type: "website",
  },
};

// Header, footer và nút liên hệ nổi dùng chung cho mọi trang.
// RevealObserver đặt trong từng trang có dùng class .reveal, để chạy lại mỗi lần chuyển trang.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // scroll-pt-16: chừa chỗ cho header dính ở trên (cao 64px) khi cuộn tới #id hoặc chuyển trang.
    <html lang="vi" className={`${beVietnamPro.variable} h-full scroll-pt-16 antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
