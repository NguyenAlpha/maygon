import type { Metadata } from "next";
import Image from "next/image";
import { CallLink, ZaloLink } from "@/components/contact";
import { PageIntro } from "@/components/page-intro";
import sampleReport from "@/assets/sample-report.png";
import { brand } from "@/content/site";

export const metadata: Metadata = {
  title: "Báo cáo khám máy mẫu",
  description:
    "Báo cáo thật từ một lần khám máy Windows (đã che thông tin máy): tình trạng ổ đĩa, RAM, phần mềm tự chạy, rác của phần mềm đã gỡ và việc nên làm tiếp.",
  alternates: { canonical: "/bao-cao-mau" },
};

const parts = [
  {
    title: "Tình trạng máy",
    body: "Sáu ô tóm tắt: ổ C còn trống bao nhiêu, ổ cứng còn khoẻ không, RAM có đủ dùng, bao nhiêu phần mềm tự chạy khi bật máy, lần khởi động lại gần nhất, và rác của phần mềm đã gỡ còn bao nhiêu mục, chiếm bao nhiêu dung lượng.",
  },
  {
    title: "Đánh giá bằng màu",
    body: "Mỗi ô có nhãn màu: xanh là ổn, vàng là nên làm, đỏ là cần làm ngay. Không cần biết kỹ thuật vẫn nhìn ra máy đang có vấn đề ở đâu.",
  },
  {
    title: "Đã làm trong buổi này",
    body: "Ở báo cáo trước khi làm, mục này trống. Ở báo cáo sau, mục này liệt kê những gì đã dọn, đã tắt, đã gỡ.",
  },
  {
    title: "Nên làm tiếp",
    body: "Danh sách việc đề xuất, xếp theo mức độ: cần làm ngay, nên làm, gợi ý. Viết bằng lời dễ hiểu, ví dụ “ổ C gần đầy: chuyển ảnh, video sang ổ khác”.",
  },
  {
    title: "Chỉ đọc, không thay đổi máy",
    body: "Công cụ lập báo cáo chỉ đọc thông tin, không sửa gì trên máy. Báo cáo không chứa mật khẩu hay nội dung file cá nhân.",
  },
];

export default function SampleReportPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/bao-cao-mau", label: "Báo cáo mẫu" }]}
        title="Báo cáo khám máy mẫu"
        lead={`Báo cáo thật lập bằng công cụ ${brand.name} tự viết, chụp từ máy của chính người làm, đã che tên máy, số serial và tên người dùng. Mỗi khách nhận báo cáo như thế này trước khi làm và sau khi làm.`}
      />

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <Image
            src={sampleReport}
            alt="Báo cáo tình trạng máy tính mẫu: ổ C còn trống 8.1 GB, 47 mục rác của phần mềm đã gỡ, danh sách việc nên làm"
            sizes="(min-width: 1024px) 640px, 100vw"
            placeholder="blur"
            className="rounded-xl border border-slate-200 shadow-sm lg:sticky lg:top-24"
          />
          <ol className="space-y-6">
            {parts.map((part, i) => (
              <li key={part.title}>
                <h2 className="font-semibold">
                  {i + 1}. {part.title}
                </h2>
                <p className="mt-1 text-slate-700">{part.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <section className="mt-12 max-w-3xl rounded-xl border-2 border-brand-500 p-6">
          <h2 className="text-xl font-bold tracking-tight">Muốn xem báo cáo của máy bạn?</h2>
          <p className="mt-2 text-slate-600">
            Khám máy miễn phí. Bạn nhận báo cáo trước, quyết định có làm hay không sau.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ZaloLink>Khám máy miễn phí qua Zalo</ZaloLink>
            <CallLink />
          </div>
        </section>
      </div>
    </>
  );
}
