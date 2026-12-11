import { brand } from "@/content/site";
import { CallLink, ZaloLink } from "@/components/contact";

// Các dòng hiện lần lượt khi mở trang.
const enter = "motion-safe:animate-enter";

export function Hero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className={`text-sm font-semibold text-emerald-700 ${enter}`}>{brand.tagline}</p>
        <h1
          className={`mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl ${enter} [animation-delay:100ms]`}
        >
          Máy chậm không phải vì thiếu app dọn dẹp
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
          <li>Làm từ xa, bạn ngồi xem toàn bộ</li>
          <li>Tận nơi tại TPHCM</li>
          <li>Xong việc mới thanh toán</li>
        </ul>
      </div>
    </section>
  );
}
