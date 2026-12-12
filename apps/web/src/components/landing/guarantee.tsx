import Link from "next/link";
import { guaranteeExclusions, promises, safety } from "@/content/site";

export function Guarantee() {
  return (
    <section id="cam-ket" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="reveal text-3xl font-bold tracking-tight">Cam kết rõ ràng, đo được bằng con số</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((promise) => (
          <div key={promise.title} className="reveal rounded-xl border border-slate-200 p-6 transition hover:shadow-md">
            <h3 className="font-semibold">{promise.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{promise.body}</p>
          </div>
        ))}
      </div>
      <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
        {safety.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="font-bold text-brand-500">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-sm text-slate-500">
        {guaranteeExclusions}{" "}
        <Link href="/chinh-sach" className="font-semibold text-brand-700 hover:underline">
          Xem đầy đủ chính sách
        </Link>
      </p>
    </section>
  );
}
