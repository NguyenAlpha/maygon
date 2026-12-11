"use client";

import { useEffect } from "react";

// Thêm class is-visible cho các phần tử .reveal khi chúng lọt vào màn hình, để CSS cho bay lên.
// Các phần tử vào màn hình cùng lúc (vd thẻ cùng hàng) bay lần lượt, cách nhau 120ms,
// chờ tối đa 480ms để phần tử cuối không phải đợi lâu khi nhiều phần tử vào cùng lúc.
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--reveal-delay", `${Math.min(i, 4) * 120}ms`);
            el.classList.add("is-visible");
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
