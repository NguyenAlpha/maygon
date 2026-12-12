import type { Metadata } from "next";
import { CallLink, ZaloLink } from "@/components/contact";
import { PageIntro } from "@/components/page-intro";
import { brand, contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Hướng dẫn kết nối UltraViewer",
  description:
    "Cách cài UltraViewer và gửi ID, mật khẩu để Máy Gọn hỗ trợ máy Windows từ xa. Bạn xem toàn bộ thao tác và ngắt kết nối bất cứ lúc nào.",
  alternates: { canonical: "/huong-dan-ket-noi" },
};

const downloadUrl = "https://www.ultraviewer.net/vi/download.html";

const prepare = [
  "Nhắn Zalo hẹn giờ trước, mô tả qua tình trạng máy",
  "Laptop thì cắm sạc, mạng ổn định",
  "Lưu và đóng file đang làm, đóng tab ngân hàng, email riêng tư",
  "Đăng nhập Windows bằng tài khoản có quyền quản trị (Administrator)",
];

const steps = [
  {
    title: "Tải UltraViewer từ trang chính thức",
    body: "Chỉ tải từ trang ultraviewer.net. Không tải từ trang chia sẻ phần mềm hay link người lạ gửi.",
  },
  {
    title: "Cài đặt và mở UltraViewer",
    body: "Mở file vừa tải, cài như phần mềm bình thường, rồi mở UltraViewer lên.",
  },
  {
    title: "Gửi ID và Password qua Zalo",
    body: `Trên UltraViewer có hai thông tin: ID và Password (mật khẩu). Chụp màn hình hoặc gõ lại, gửi qua Zalo cho số ${contact.phoneDisplay}. Không gửi cho ai khác.`,
  },
  {
    title: "Ngồi xem trong lúc làm",
    body: "Khi kết nối, bạn thấy chuột tự di chuyển trên màn hình. Cứ ngồi xem, có gì thắc mắc thì hỏi qua Zalo hoặc khung chat của UltraViewer.",
  },
  {
    title: "Tắt UltraViewer khi xong",
    body: "Xong việc, thoát hẳn UltraViewer là kết nối chấm dứt. Muốn chắc chắn hơn, bạn gỡ UltraViewer luôn, lần sau cần thì cài lại.",
  },
];

export default function ConnectGuidePage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/huong-dan-ket-noi", label: "Hướng dẫn kết nối" }]}
        title="Hướng dẫn kết nối UltraViewer"
        lead={`${brand.name} làm từ xa qua UltraViewer, phần mềm điều khiển máy tính từ xa phổ biến ở Việt Nam. Mất khoảng 5 phút để cài, bạn xem được toàn bộ thao tác.`}
      />

      <article className="mx-auto max-w-3xl space-y-12 px-5 py-12 md:py-16">
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Trước khi bắt đầu</h2>
          <ul className="mt-4 space-y-2">
            {prepare.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-brand-500">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">5 bước kết nối</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-500 font-bold text-slate-900">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-slate-700">{step.body}</p>
                  {i === 0 && (
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold text-brand-700 hover:underline"
                    >
                      Mở trang tải UltraViewer <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl bg-slate-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Bạn luôn nắm quyền</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>Ngắt kết nối bất cứ lúc nào: tắt UltraViewer hoặc rút mạng.</li>
            <li>{brand.name} không mở file cá nhân của bạn (tài liệu, ảnh, video).</li>
            <li>Không bao giờ hỏi mật khẩu ngân hàng, mã OTP hay mật khẩu email của bạn.</li>
          </ul>
        </section>

        <section className="rounded-xl bg-rose-50 p-6 text-rose-900">
          <h2 className="text-xl font-bold tracking-tight">Cẩn thận lừa đảo</h2>
          <p className="mt-3">
            {brand.name} không bao giờ tự gọi điện báo máy bạn bị virus hay yêu cầu cài phần mềm điều khiển. Chỉ kết
            nối khi chính bạn liên hệ và hẹn trước. Ai gọi đến tự xưng là {brand.name} mà không phải số{" "}
            {contact.phoneDisplay} thì đừng làm theo.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold tracking-tight">Không cài được UltraViewer?</h2>
          <p className="mt-2 text-slate-700">Nhắn Zalo, {brand.name} hướng dẫn cách khác.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ZaloLink>Nhắn Zalo hẹn giờ</ZaloLink>
            <CallLink />
          </div>
        </section>
      </article>
    </>
  );
}
