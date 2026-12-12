import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import {
  brand,
  contact,
  guaranteeExclusions,
  payment,
  promises,
  remoteScope,
  safety,
  singleJobs,
  workingHours,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Chính sách dịch vụ, bảo hành và dữ liệu cá nhân",
  description:
    "Phạm vi dịch vụ, báo giá và thanh toán, bảo hành 7 ngày, hoàn tiền 100%, an toàn khi làm từ xa và cách Máy Gọn xử lý dữ liệu cá nhân của khách.",
  alternates: { canonical: "/chinh-sach" },
};

// Ngày cập nhật chính sách gần nhất. Sửa nội dung trang này thì đổi ngày.
const updatedAt = "12/12/2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-3 text-slate-700">{children}</div>
    </section>
  );
}

export default function PolicyPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/chinh-sach", label: "Chính sách" }]}
        title="Chính sách dịch vụ"
        lead={`Những gì ${brand.name} cam kết với bạn, viết rõ trước khi bạn quyết định. Cập nhật ngày ${updatedAt}.`}
      />

      <article className="mx-auto max-w-3xl space-y-12 px-5 py-12 md:py-16">
        <Section title="1. Phạm vi dịch vụ">
          <p>{remoteScope.can}</p>
          <p>{remoteScope.cannot}</p>
          <p>{singleJobs.notIncluded}</p>
        </Section>

        <Section title="2. Báo giá và thanh toán">
          <ul className="list-disc space-y-2 pl-5">
            <li>Mọi việc đều bắt đầu bằng khám máy miễn phí. Giá báo trước khi làm, bạn đồng ý mới làm.</li>
            <li>Giá cố định theo gói hoặc theo việc, không phát sinh. Hạng mục ngoài báo giá được hỏi lại trước.</li>
            <li>Làm tận nơi tại TPHCM: phí di chuyển báo trước khi đến.</li>
            <li>Thanh toán: {payment.toLowerCase()}. Không xử lý được thì không mất tiền.</li>
            <li>
              Giờ làm việc {workingHours.regular}. {workingHours.outside}.
            </li>
          </ul>
        </Section>

        <Section title="3. Bảo hành và hoàn tiền">
          <ul className="list-disc space-y-2 pl-5">
            {promises.map((promise) => (
              <li key={promise.title}>
                <strong className="text-slate-900">{promise.title}.</strong> {promise.body}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-600">{guaranteeExclusions}</p>
        </Section>

        <Section title="4. An toàn khi làm từ xa">
          <ul className="list-disc space-y-2 pl-5">
            {safety.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>Không bao giờ hỏi mật khẩu ngân hàng, mã OTP hay mật khẩu email của bạn.</li>
          </ul>
        </Section>

        <Section title="5. Dữ liệu cá nhân">
          <p>
            {brand.name} chỉ thu thập những gì cần để làm việc cho bạn:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Số điện thoại, tên Zalo: để liên hệ, hẹn giờ, báo giá và bảo hành.</li>
            <li>
              Báo cáo khám máy: tên máy, cấu hình, dung lượng ổ đĩa, danh sách phần mềm. Dùng để báo giá, so sánh trước
              – sau và bảo hành.
            </li>
          </ul>
          <p>{brand.name} cam kết:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Không mở, không sao chép file cá nhân của bạn (tài liệu, ảnh, video, tin nhắn).</li>
            <li>Không lưu mật khẩu của bạn.</li>
            <li>Không bán, không chia sẻ thông tin của bạn cho bên khác, không dùng để quảng cáo.</li>
            <li>Không đăng báo cáo của khách lên mạng. Báo cáo mẫu trên trang là của máy chính người làm.</li>
          </ul>
          <p>
            Website đếm lượt xem trang bằng Vercel Web Analytics: ẩn danh, không dùng cookie, không gắn với địa chỉ IP
            hay cá nhân nào, chỉ dùng để biết trang nào được xem nhiều.
          </p>
          <p>
            Bạn có quyền hỏi {brand.name} đang lưu thông tin gì của bạn và yêu cầu xoá bất cứ lúc nào, qua Zalo hoặc
            điện thoại.
          </p>
        </Section>

        <Section title="6. Liên hệ">
          <p>
            Điện thoại / Zalo:{" "}
            <a href={contact.phoneHref} className="font-semibold text-brand-700 hover:underline">
              {contact.phoneDisplay}
            </a>
          </p>
        </Section>
      </article>
    </>
  );
}
