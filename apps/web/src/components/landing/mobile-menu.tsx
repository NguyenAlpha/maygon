"use client";

import { Suspense, useEffect, useState } from "react";
import { NavLinkList, NavLinks } from "@/components/landing/nav-links";

// Nút ☰ và danh sách link trên màn hình nhỏ. Đóng khi bấm link, bấm ra ngoài hoặc nhấn Esc.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = "block px-5 py-3";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="grid size-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-6">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d={open ? "M6 18 18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"}
          />
        </svg>
      </button>

      {open && (
        <>
          {/* Lớp phủ phía dưới header: bấm ra ngoài để đóng. Header có backdrop-blur nên dùng absolute, không dùng fixed. */}
          <div aria-hidden="true" onClick={close} className="absolute inset-x-0 top-full h-dvh bg-slate-900/20" />
          <nav
            id="mobile-menu"
            aria-label="Menu"
            className="absolute inset-x-0 top-full border-b border-slate-200 bg-white py-2 text-slate-700 shadow-lg"
          >
            <Suspense fallback={<NavLinkList pathname={null} className={linkClass} onNavigate={close} />}>
              <NavLinks className={linkClass} onNavigate={close} />
            </Suspense>
          </nav>
        </>
      )}
    </div>
  );
}
