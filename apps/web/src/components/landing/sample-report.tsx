import Image from "next/image";
import Link from "next/link";
import sampleReport from "@/assets/sample-report.png";

const points = [
  "Tình trạng ổ đĩa, RAM, phần mềm tự chạy, đánh giá bằng màu: tốt, nên làm, cần làm ngay.",
  "Đếm được rác của phần mềm đã gỡ: bao nhiêu mục, chiếm bao nhiêu dung lượng.",
  "Việc nên làm tiếp, viết bằng lời dễ hiểu, không cần biết kỹ thuật.",
  "Chạy lại sau khi dọn để bạn so sánh trước – sau.",
];

export function SampleReport() {
  return (
    <section id="bao-cao" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="reveal max-w-2xl text-3xl font-bold tracking-tight">Bạn nhận được báo cáo, không chỉ một câu “xong rồi”</h2>
      <p className="reveal mt-4 max-w-2xl text-slate-600">
        Báo cáo thật từ một lần khám (đã che thông tin máy). Mỗi khách đều nhận báo cáo như thế này trước khi làm và
        sau khi làm.
      </p>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
        <Image
          src={sampleReport}
          alt="Báo cáo tình trạng máy tính mẫu: ổ C còn trống 8.1 GB, 47 mục rác của phần mềm đã gỡ, danh sách việc nên làm"
          sizes="(min-width: 1024px) 640px, 100vw"
          placeholder="blur"
          className="reveal rounded-xl border border-slate-200 shadow-sm"
        />
        <ul className="reveal space-y-5">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="font-bold text-brand-500">
                ✓
              </span>
              <span className="text-slate-700">{point}</span>
            </li>
          ))}
          <li>
            <Link href="/bao-cao-mau" className="font-semibold text-brand-700 hover:underline">
              Xem giải thích từng phần của báo cáo <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
