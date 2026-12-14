import Link from "next/link";
import { brand } from "@/content/site";
import { CallLink, ZaloLink } from "@/components/contact";

// Các dòng hiện lần lượt khi mở trang.
const enter = "motion-safe:animate-enter";

// Số liệu chép đúng từ báo cáo mẫu (src/assets/sample-report.png). Đổi ảnh báo cáo thì sửa theo.
const statusTone = {
  bad: { dot: "bg-red-500", text: "text-red-700", bar: "bg-red-500" },
  warn: { dot: "bg-amber-400", text: "text-amber-700", bar: "bg-amber-400" },
  good: { dot: "bg-brand-500", text: "text-brand-700", bar: "bg-brand-500" },
};

const reportItems: {
  label: string;
  value: string;
  status: string;
  tone: keyof typeof statusTone;
  usage?: number;
}[] = [
  { label: "Ổ C (ổ cài Windows)", value: "Còn trống 8.1 GB", status: "Gần đầy", tone: "bad", usage: 95 },
  { label: "Rác của phần mềm đã gỡ", value: "47 mục · 1.6 GB", status: "Có thể dọn", tone: "warn" },
  { label: "Phần mềm tự chạy khi bật máy", value: "15 phần mềm", status: "Hợp lý", tone: "good" },
];

function ReportPreview() {
  return (
    <div className="relative">
      {/* Mảng màu mờ phía sau thẻ cho có chiều sâu. */}
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-3xl bg-brand-500/15 blur-2xl" />
      <figure className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="font-semibold">Báo cáo tình trạng máy</p>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Trước khi làm</span>
        </div>
        <ul className="mt-5 space-y-3">
          {reportItems.map((item) => {
            const tone = statusTone[item.tone];
            return (
              <li key={item.label} className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">{item.label}</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <p className="text-lg font-bold tracking-tight">{item.value}</p>
                  <p className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold ${tone.text}`}>
                    <span aria-hidden="true" className={`size-2 rounded-full ${tone.dot}`} />
                    {item.status}
                  </p>
                </div>
                {item.usage !== undefined && (
                  <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${item.usage}%` }} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Trích từ một báo cáo thật, đã che thông tin máy</span>
          <Link href="/bao-cao-mau" className="font-semibold text-brand-700 hover:underline">
            Xem báo cáo đầy đủ <span aria-hidden="true">→</span>
          </Link>
        </figcaption>
      </figure>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50">
      {/* Lưới ô mờ dần về phía dưới, chỉ để trang trí. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(15_23_42/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.05)_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_at_top_left,black_40%,transparent_75%)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[3fr_2fr]">
        <div>
          <p
            className={`inline-flex rounded-full border border-brand-500/30 bg-white px-3 py-1 text-sm font-semibold text-brand-700 ${enter}`}
          >
            {brand.tagline}
          </p>
          <h1
            className={`mt-5 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl ${enter} [animation-delay:100ms]`}
          >
            Máy chậm <span className="text-brand-700">không phải vì</span> thiếu app dọn
            dẹp
          </h1>
          <p className={`mt-6 max-w-2xl text-lg text-slate-600 ${enter} [animation-delay:200ms]`}>
            App tối ưu làm giống nhau cho mọi máy. {brand.name} khám riêng máy của bạn, chỉ rõ từng vấn đề, dọn
            tận gốc và gửi báo cáo trước – sau để bạn tự kiểm chứng.
          </p>
          <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${enter} [animation-delay:300ms]`}>
            <ZaloLink>Khám máy miễn phí qua Zalo</ZaloLink>
            <CallLink />
          </div>
          <ul
            className={`mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 ${enter} [animation-delay:400ms]`}
          >
            {["Làm từ xa, bạn ngồi xem toàn bộ", "Tận nơi tại TPHCM", "Xong việc mới thanh toán"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="font-bold text-brand-500">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={`${enter} [animation-delay:300ms]`}>
          <ReportPreview />
        </div>
      </div>
    </section>
  );
}
