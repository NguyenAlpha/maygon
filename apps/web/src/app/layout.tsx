import { Analytics } from "@vercel/analytics/next";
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
    // Từ khoá người ta gõ trước, tên thương hiệu sau: thương hiệu mới chưa ai tìm theo tên.
    default: `Dọn máy tính, sửa lỗi Windows từ xa — ${brand.name}`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Khám máy tính Windows miễn phí, dọn tận gốc, sửa lỗi phần mềm, cài đặt từ xa qua UltraViewer. Báo cáo trước – sau cho từng máy, xong việc mới thanh toán. Làm tận nơi tại TPHCM.",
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
        {/* Đếm lượt xem trang ẩn danh, không cookie. Chỉ chạy khi deploy trên Vercel và đã bật Web Analytics. */}
        <Analytics />
      </body>
    </html>
  );
}
