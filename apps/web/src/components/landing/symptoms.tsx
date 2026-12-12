import { ProblemCards } from "@/components/problem-cards";
import { remoteScope } from "@/content/site";

export function Symptoms() {
  return (
    <section id="van-de" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="reveal text-3xl font-bold tracking-tight">Máy bạn đang gặp chuyện nào?</h2>
      <p className="reveal mt-4 max-w-2xl text-slate-600">
        Chọn vấn đề giống máy bạn nhất. Không chắc thì cứ nhắn Zalo mô tả, khám máy miễn phí.
      </p>

      <div className="mt-10">
        <ProblemCards />
      </div>

      <div className="reveal mt-8 rounded-xl bg-slate-50 p-6 text-sm">
        <p className="font-semibold text-slate-900">{remoteScope.can}</p>
        <p className="mt-1 text-slate-600">{remoteScope.cannot}</p>
      </div>
    </section>
  );
}
