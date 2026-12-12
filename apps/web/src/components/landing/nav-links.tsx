"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Trang riêng, hoặc khối trên trang chủ (/#...) khi chưa có trang riêng.
const links = [
  { href: "/van-de", label: "Vấn đề" },
  { href: "/bao-cao-mau", label: "Báo cáo mẫu" },
  { href: "/#bang-gia", label: "Bảng giá" },
  { href: "/#cam-ket", label: "Cam kết" },
  { href: "/#hoi-dap", label: "Hỏi đáp" },
];

// Link tới khối trên trang chủ (/#...) không bao giờ được đánh dấu là trang hiện tại.
function isCurrent(pathname: string | null, href: string) {
  if (!pathname || href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export type NavItem = { href: string; label: string };

type ListProps = {
  className: string;
  onNavigate?: () => void;
  // Danh sách thả xuống dưới mục "Vấn đề" (chỉ dùng trên máy tính). Truyền từ server chỉ tên và đường dẫn,
  // để không đóng gói nội dung các trang vấn đề vào JavaScript.
  problemLinks?: NavItem[];
};

function ProblemDropdown({ pathname, items }: { pathname: string | null; items: NavItem[] }) {
  return (
    // Mở khi rê chuột hoặc khi dùng phím Tab (focus-visible). Không dùng focus-within: bấm chuột vào một mục
    // thì link vẫn giữ focus sau khi chuyển trang, menu sẽ kẹt mở. pt-5 nối liền khoảng trống để rê chuột xuống không bị đóng.
    <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-5 opacity-0 transition group-hover:visible group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100">
      <ul className="w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
        {items.map((item) => {
          const current = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 hover:bg-slate-50 ${current ? "font-semibold text-brand-700" : "text-slate-700"}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li className="mt-1 border-t border-slate-100 pt-1">
          <Link href="/van-de" className="block rounded-lg px-3 py-2 font-semibold text-brand-700 hover:bg-slate-50">
            Xem tất cả vấn đề <span aria-hidden="true">→</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

// Danh sách link, đánh dấu trang hiện tại. pathname = null: chưa biết trang (bản dự phòng của Suspense).
export function NavLinkList({
  pathname,
  className,
  onNavigate,
  problemLinks,
}: ListProps & { pathname: string | null }) {
  return links.map((link) => {
    const current = isCurrent(pathname, link.href);
    const anchor = (
      <Link
        key={link.href}
        href={link.href}
        aria-current={current ? "page" : undefined}
        onClick={onNavigate}
        className={`${className} ${current ? "font-semibold text-brand-700" : "hover:text-slate-900"}`}
      >
        {link.label}
      </Link>
    );
    if (link.href !== "/van-de" || !problemLinks) return anchor;
    return (
      <div key={link.href} className="group relative">
        {anchor}
        <ProblemDropdown pathname={pathname} items={problemLinks} />
      </div>
    );
  });
}

// usePathname cần Suspense bao ngoài: trang /van-de/[slug] có bản khung dựng sẵn cho đường dẫn chưa biết trước.
export function NavLinks(props: ListProps) {
  return <NavLinkList pathname={usePathname()} {...props} />;
}
