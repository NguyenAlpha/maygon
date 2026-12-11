import { formatVnd, singleJobs } from "@/content/site";
import { ZaloLink } from "@/components/contact";

export function SingleJobs() {
  return (
    <section id="xu-ly-le" className="scroll-mt-16 border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="reveal text-3xl font-bold tracking-tight">Chỉ cần xử lý một việc?</h2>
        <p className="reveal mt-4 max-w-2xl text-slate-600">
          Sửa lỗi, cài phần mềm, cấu hình máy: một mức giá cho mọi việc, báo trước khi làm. Mỗi lần xử lý đều{" "}
          <strong className="text-slate-900">tặng kèm báo cáo khám máy</strong>.
        </p>

        <div className="reveal mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <p>
            <span className="text-3xl font-bold">{formatVnd(singleJobs.firstPrice)}</span>{" "}
            <span className="text-slate-600">việc đầu tiên</span>
          </p>
          <p>
            <span className="text-3xl font-bold">{formatVnd(singleJobs.nextPrice)}</span>{" "}
            <span className="text-slate-600">mỗi việc từ việc thứ hai</span>
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {singleJobs.groups.map((group) => (
            <div
              key={group.name}
              className="reveal rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
            >
              <h3 className="font-semibold">{group.name}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {group.examples.map((example) => (
                  <li key={example} className="flex gap-2">
                    <span aria-hidden="true" className="font-bold text-emerald-600">
                      ✓
                    </span>
                    <span className="text-slate-700">{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="reveal mt-6 max-w-3xl text-sm text-slate-500">{singleJobs.notIncluded}</p>
        <div className="reveal mt-8">
          <ZaloLink>Nhắn Zalo mô tả việc cần làm</ZaloLink>
        </div>
      </div>
    </section>
  );
}
