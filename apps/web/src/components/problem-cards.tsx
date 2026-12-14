import Link from "next/link";
import { problems } from "@/content/problems";

// Lưới ô vấn đề, dùng ở trang chủ và trang /van-de. Mỗi ô dẫn tới trang chi tiết.
export function ProblemCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {problems.map((problem) => (
        <Link
          key={problem.slug}
          href={`/van-de/${problem.slug}`}
          className="reveal group flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:border-brand-500 hover:shadow-md"
        >
          <h3 className="font-semibold">{problem.card.title}</h3>
          <p className="mt-2 flex-1 text-sm text-slate-600">{problem.card.body}</p>
          <p className="mt-4 text-sm font-semibold text-brand-700 group-hover:underline">
            Cách xử lý <span aria-hidden="true">→</span>
          </p>
        </Link>
      ))}
    </div>
  );
}
