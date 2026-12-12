import Link from "next/link";

type Crumb = { href: string; label: string };

// Phần đầu của các trang con: đường dẫn (breadcrumb), tiêu đề, đoạn giới thiệu.
export function PageIntro({ crumbs, title, lead }: { crumbs: Crumb[]; title: string; lead: string }) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <nav aria-label="Đường dẫn" className="text-sm text-slate-500">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link href="/" className="hover:text-slate-900">
                Trang chủ
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex gap-x-2">
                <span aria-hidden="true">/</span>
                <Link href={crumb.href} className="hover:text-slate-900">
                  {crumb.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">{lead}</p>
      </div>
    </section>
  );
}
