import Link from "next/link";
import { brand, contact, workingHours } from "@/content/site";
import { CallLink, ZaloLink } from "@/components/contact";
import { Logo } from "@/components/logo";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="reveal rounded-3xl bg-brand-500 px-6 py-12 text-center text-slate-900 md:py-16">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Máy bạn đang có vấn đề gì?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-800">
          Nhắn Zalo để được khám máy miễn phí. Bạn nhận báo cáo trước, quyết định sau.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ZaloLink tone="dark">Khám máy miễn phí qua Zalo</ZaloLink>
          <CallLink />
        </div>
      </div>
    </section>
  );
}

const footerLinks = [
  { href: "/van-de", label: "Vấn đề thường gặp" },
  { href: "/bao-cao-mau", label: "Báo cáo mẫu" },
  { href: "/huong-dan-ket-noi", label: "Hướng dẫn kết nối" },
  { href: "/chinh-sach", label: "Chính sách" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      {/* Chừa chỗ bên phải (desktop) và bên dưới (điện thoại) cho nút liên hệ nổi. */}
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pt-10 pr-20 pb-28 text-sm md:flex-row md:justify-between md:pr-24 md:pb-10">
        <div>
          <Logo variant="dark" className="h-8 w-auto" />
          <p className="mt-3">{brand.tagline}</p>
          <nav aria-label="Liên kết cuối trang" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="md:text-right">
          <p>
            Điện thoại / Zalo:{" "}
            <a href={contact.phoneHref} className="font-semibold text-white hover:underline">
              {contact.phoneDisplay}
            </a>
          </p>
          <p className="mt-1">
            Giờ làm việc {workingHours.regular} · {workingHours.outside.toLowerCase()}
          </p>
          <p className="mt-1">Làm từ xa toàn quốc · Tận nơi tại TPHCM</p>
        </div>
      </div>
    </footer>
  );
}
