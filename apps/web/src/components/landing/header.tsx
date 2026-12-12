import Link from "next/link";
import { Suspense } from "react";
import { ZaloLink } from "@/components/contact";
import { MobileMenu } from "@/components/landing/mobile-menu";
import { NavLinkList, NavLinks } from "@/components/landing/nav-links";
import { Logo } from "@/components/logo";
import { problems } from "@/content/problems";

const problemLinks = problems.map((problem) => ({ href: `/van-de/${problem.slug}`, label: problem.card.title }));

// Header cao h-16 ở mọi cỡ màn hình, khớp scroll-pt-16 ở layout.
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Link href="/" className="shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav className="hidden gap-6 text-sm text-slate-600 lg:flex">
          <Suspense
            fallback={<NavLinkList pathname={null} className="whitespace-nowrap" problemLinks={problemLinks} />}
          >
            <NavLinks className="whitespace-nowrap" problemLinks={problemLinks} />
          </Suspense>
        </nav>
        <div className="flex items-center gap-2">
          <ZaloLink size="sm">
            <span className="lg:hidden">Khám miễn phí</span>
            <span className="hidden lg:inline">Khám máy miễn phí</span>
          </ZaloLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
