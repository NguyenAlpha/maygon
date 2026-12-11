import { ZaloLink } from "@/components/contact";
import { Logo } from "@/components/logo";

const links = [
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#bao-cao", label: "Báo cáo mẫu" },
  { href: "#bang-gia", label: "Bảng giá" },
  { href: "#cam-ket", label: "Cam kết" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <a href="#" className="shrink-0">
          <Logo className="h-8 w-auto" />
        </a>
        <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-slate-900">
              {link.label}
            </a>
          ))}
        </nav>
        <ZaloLink size="sm">Khám máy miễn phí</ZaloLink>
      </div>
    </header>
  );
}
