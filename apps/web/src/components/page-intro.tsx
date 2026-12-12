import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/content/site";

type Crumb = { href: string; label: string };

// Phần đầu của các trang con: đường dẫn (breadcrumb), tiêu đề, đoạn giới thiệu.
export function PageIntro({ crumbs, title, lead }: { crumbs: Crumb[]; title: string; lead: string }) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ href: "/", label: "Trang chủ" }, ...crumbs].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: `${siteUrl}${crumb.href === "/" ? "" : crumb.href}`,
    })),
  };

  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <JsonLd data={breadcrumb} />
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
