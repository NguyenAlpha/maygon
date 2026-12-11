import Image from "next/image";
import ownerPhoto from "@/assets/owner.jpg";
import { brand, owner, payment, workingHours } from "@/content/site";

const principles = [
  { title: "Minh bạch", body: "Bạn thấy mọi thao tác trên màn hình và nhận báo cáo bằng con số." },
  { title: "Rõ ràng", body: "Báo giá trước khi làm, đúng như đã báo, không phát sinh." },
  { title: "Uy tín", body: "Không xử lý được thì không lấy tiền." },
];

export function Owner() {
  return (
    <section id="nguoi-lam" className="scroll-mt-16 border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[2fr_3fr] md:py-24">
        <Image
          src={ownerPhoto}
          alt={`${owner.name}, người trực tiếp làm của ${brand.name}`}
          sizes="(min-width: 768px) 400px, 100vw"
          placeholder="blur"
          className="reveal mx-auto w-full max-w-sm rounded-2xl shadow-md"
        />
        <div>
          <p className="reveal text-sm font-semibold text-emerald-700">Người trực tiếp làm</p>
          <h2 className="reveal mt-2 text-3xl font-bold tracking-tight">Xin chào, mình là {owner.name}</h2>
          <p className="reveal mt-4 text-slate-600">
            Mình là {owner.role.toLowerCase()} và là người trực tiếp làm từng máy của {brand.name}. Các app tối ưu trên
            thị trường chỉ xử lý phần bề mặt, nên mình tự viết bộ công cụ dọn chuyên sâu theo từng phần mềm cho những
            gì chúng bỏ sót.
          </p>
          <ul className="mt-6 space-y-3">
            {principles.map((principle) => (
              <li key={principle.title} className="reveal">
                <span className="font-semibold">{principle.title}:</span>{" "}
                <span className="text-slate-600">{principle.body}</span>
              </li>
            ))}
          </ul>
          <p className="reveal mt-6 font-semibold">— {owner.name}</p>

          <dl className="reveal mt-8 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Giờ làm việc</dt>
              <dd className="mt-1 text-slate-600">{workingHours.regular}</dd>
              <dd className="text-slate-600">{workingHours.outside}</dd>
            </div>
            <div>
              <dt className="font-semibold">Thanh toán</dt>
              <dd className="mt-1 text-slate-600">{payment}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
