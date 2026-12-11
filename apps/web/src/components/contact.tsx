import { contact } from "@/content/site";

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2";

const sizes = {
  md: "px-5 py-3",
  sm: "px-4 py-2 text-sm",
};

const tones = {
  // Xanh lá thương hiệu, đậm hơn logo (#059669) một bậc để chữ trắng đủ tương phản (5.5:1).
  brand: "bg-emerald-700 hover:bg-emerald-800 focus-visible:outline-emerald-700",
  dark: "bg-slate-900 hover:bg-slate-700 focus-visible:outline-slate-900",
};

// className chỉ dùng cho bố cục (vd mt-auto); màu và kích thước đổi qua tone / size để không xung đột class.
export function ZaloLink({
  children = "Nhắn Zalo",
  tone = "brand",
  size = "md",
  className = "",
}: {
  children?: React.ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <a
      href={contact.zaloHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes[size]} text-white ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}

export function CallLink() {
  return (
    <a
      href={contact.phoneHref}
      className={`${base} ${sizes.md} border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus-visible:outline-slate-900`}
    >
      <PhoneIcon className="size-5" />
      Gọi {contact.phoneDisplay}
    </a>
  );
}

// Nút liên hệ nổi ở góc phải, hiện trên mọi màn hình.
export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      <a
        href={contact.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo"
        className="relative grid size-14 place-items-center rounded-full bg-[#0068ff] text-sm font-bold text-white shadow-lg transition hover:bg-[#0056d6] active:scale-95"
      >
        {/* Vòng sóng lan ra phía sau nút để thu hút sự chú ý. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#0068ff] motion-safe:animate-ring"
        />
        Zalo
      </a>
      <a
        href={contact.phoneHref}
        aria-label={`Gọi ${contact.phoneDisplay}`}
        className="grid size-14 place-items-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:bg-emerald-700 active:scale-95"
      >
        <PhoneIcon className="size-6" />
      </a>
    </div>
  );
}
