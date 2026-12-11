import {
  devPackage,
  discountPercent,
  extras,
  finalPrice,
  formatVnd,
  launchPromo,
  packages,
  type ServicePackage,
} from "@/content/site";
import { ZaloLink } from "@/components/contact";

function Price({ pkg }: { pkg: ServicePackage }) {
  const percent = discountPercent(pkg);
  if (percent === 0) {
    return <p className="text-3xl font-bold">{formatVnd(pkg.price)}</p>;
  }
  return (
    <div>
      <p className="text-sm text-slate-500">
        <s>{formatVnd(pkg.price)}</s> <span className="font-semibold text-rose-600">−{percent}%</span>
      </p>
      <p className="text-3xl font-bold">{formatVnd(finalPrice(pkg))}</p>
    </div>
  );
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="font-bold text-emerald-600">
            ✓
          </span>
          <span className="text-slate-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section id="bang-gia" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="reveal text-3xl font-bold tracking-tight">Bảng giá trọn gói</h2>
        <p className="reveal mt-4 max-w-2xl text-slate-600">
          Mọi gói đều bắt đầu bằng <strong className="text-slate-900">khám máy miễn phí</strong>. Giá cố định, báo
          trước khi làm, không phát sinh.
        </p>
        {launchPromo.percent > 0 && (
          <p className="mt-6 inline-block rounded-lg bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700">
            Ưu đãi ra mắt: giảm {launchPromo.percent}% mọi gói {launchPromo.note}
          </p>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`reveal flex flex-col gap-5 rounded-xl bg-white p-6 transition ${
                pkg.recommended
                  ? "border-2 border-emerald-600 shadow-md hover:shadow-xl"
                  : "border border-slate-200 hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold">{pkg.name}</h3>
                  {pkg.recommended && (
                    <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                      Khuyên dùng
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600">{pkg.summary}</p>
              </div>
              <Price pkg={pkg} />
              <Features items={pkg.features} />
              <ZaloLink tone={pkg.recommended ? "brand" : "dark"} className="mt-auto">
                Chọn gói {pkg.name}
              </ZaloLink>
            </div>
          ))}
        </div>

        <div className="reveal mt-6 grid gap-6 rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md md:grid-cols-[2fr_1fr] md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold">{devPackage.name}</h3>
              {devPackage.beta && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Beta</span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-600">{devPackage.summary}</p>
            <div className="mt-4">
              <Features items={devPackage.features} />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Price pkg={devPackage} />
            {devPackage.beta && <p className="text-sm text-slate-600">{devPackage.beta.note}</p>}
            <ZaloLink tone="dark">Chọn gói lập trình viên</ZaloLink>
          </div>
        </div>

        <h3 className="mt-12 text-lg font-semibold">Dịch vụ thêm</h3>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          {extras.map((extra) => (
            <div key={extra.name} className="reveal rounded-xl border border-slate-200 bg-white p-5 transition hover:shadow-md">
              <dt className="font-semibold">{extra.name}</dt>
              <dd className="mt-1 text-lg font-bold">{extra.price}</dd>
              <dd className="mt-1 text-sm text-slate-600">{extra.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
