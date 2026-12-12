import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallLink, ZaloLink } from "@/components/contact";
import { PageIntro } from "@/components/page-intro";
import { getProblem, problems, type Problem } from "@/content/problems";
import { devPackage, discountPercent, finalPrice, formatVnd, packages, singleJobs } from "@/content/site";

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }: PageProps<"/van-de/[slug]">): Promise<Metadata> {
  const problem = getProblem((await params).slug);
  if (!problem) return {};
  return {
    title: problem.title,
    description: problem.description,
    alternates: { canonical: `/van-de/${problem.slug}` },
  };
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="font-bold text-brand-500">
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

function Offer({ offer }: { offer: Problem["offer"] }) {
  if (offer === "single") {
    const example = singleJobs.firstPrice + 2 * singleJobs.nextPrice;
    return (
      <div>
        <p>
          <span className="text-2xl font-bold">{formatVnd(singleJobs.firstPrice)}</span> việc đầu tiên,{" "}
          <span className="text-2xl font-bold">{formatVnd(singleJobs.nextPrice)}</span> mỗi việc tiếp theo.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Ví dụ: cài phần mềm, cài máy in, cài email là 3 việc: {formatVnd(example)}.{" "}
          <Link href="/#xu-ly-le" className="font-semibold text-brand-700 hover:underline">
            Xem bảng giá xử lý lẻ
          </Link>
        </p>
      </div>
    );
  }

  const offered = [...packages, devPackage].filter((pkg) => offer.includes(pkg.id));
  return (
    <div>
      <ul className="space-y-1">
        {offered.map((pkg) => (
          <li key={pkg.id}>
            {pkg.name}:{" "}
            {discountPercent(pkg) > 0 && (
              <>
                <s className="text-slate-500">{formatVnd(pkg.price)}</s>{" "}
              </>
            )}
            <span className="text-2xl font-bold">{formatVnd(finalPrice(pkg))}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-slate-600">
        <Link href="/#bang-gia" className="font-semibold text-brand-700 hover:underline">
          Xem bảng giá đầy đủ
        </Link>
      </p>
    </div>
  );
}

export default async function ProblemPage({ params }: PageProps<"/van-de/[slug]">) {
  const problem = getProblem((await params).slug);
  if (!problem) notFound();
  const others = problems.filter((item) => item.slug !== problem.slug);

  return (
    <>
      <PageIntro
        crumbs={[
          { href: "/van-de", label: "Vấn đề thường gặp" },
          { href: `/van-de/${problem.slug}`, label: problem.card.title },
        ]}
        title={problem.title}
        lead={problem.description}
      />

      <article className="mx-auto max-w-3xl space-y-12 px-5 py-12 md:py-16">
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Có phải máy bạn đang thế này?</h2>
          <ul className="mt-4 space-y-2">
            {problem.signs.map((item) => (
              <Check key={item}>{item}</Check>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">{problem.causesTitle ?? "Nguyên nhân thường gặp"}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {problem.causes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Bạn có thể tự làm</h2>
          <p className="mt-2 text-sm text-slate-500">
            Các bước theo Windows 11. Trên Windows 10, tên mục có thể khác một chút.
          </p>
          <ol className="mt-6 space-y-6">
            {problem.selfHelp.map((item, i) => (
              <li key={item.title} className="rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold">
                  {i + 1}. {item.title}
                </h3>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                {item.commands && (
                  <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
                    <code>{item.commands.join("\n")}</code>
                  </pre>
                )}
                {item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-3 inline-block font-semibold text-brand-700 hover:underline"
                  >
                    {item.link.label} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl bg-rose-50 p-6">
          <h2 className="text-xl font-bold tracking-tight text-rose-900">Đừng làm</h2>
          <ul className="mt-4 space-y-2 text-rose-900">
            {problem.avoid.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="font-bold">
                  ✕
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Khi nào nên nhờ Máy Gọn</h2>
          <ul className="mt-4 space-y-2">
            {problem.callUs.map((item) => (
              <Check key={item}>{item}</Check>
            ))}
          </ul>
          {problem.note && <p className="mt-4 text-sm text-slate-600">{problem.note}</p>}
        </section>

        <section className="rounded-xl border-2 border-brand-500 p-6">
          <h2 className="text-xl font-bold tracking-tight">Để Máy Gọn xử lý từ xa</h2>
          <p className="mt-2 text-slate-600">
            Khám máy miễn phí, báo giá trước khi làm, xong việc mới thanh toán.
          </p>
          <div className="mt-4">
            <Offer offer={problem.offer} />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ZaloLink>Khám máy miễn phí qua Zalo</ZaloLink>
            <CallLink />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Lần đầu làm từ xa?{" "}
            <Link href="/huong-dan-ket-noi" className="font-semibold text-brand-700 hover:underline">
              Xem hướng dẫn kết nối
            </Link>
          </p>
        </section>

        <nav aria-label="Vấn đề khác">
          <h2 className="text-xl font-bold tracking-tight">Vấn đề khác</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/van-de/${item.slug}`} className="text-brand-700 hover:underline">
                  {item.card.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </>
  );
}
