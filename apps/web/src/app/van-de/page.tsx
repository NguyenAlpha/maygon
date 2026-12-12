import type { Metadata } from "next";
import { FinalCta } from "@/components/landing/footer";
import { PageIntro } from "@/components/page-intro";
import { ProblemCards } from "@/components/problem-cards";
import { RevealObserver } from "@/components/reveal-observer";
import { remoteScope } from "@/content/site";

export const metadata: Metadata = {
  title: "Vấn đề thường gặp trên máy Windows",
  description:
    "Ổ C đầy, máy chậm, gỡ phần mềm còn sót, lỗi Office, OneDrive, Windows Update, máy lập trình đầy rác, máy mới cần cài đặt. Cách tự xử lý và khi nào nên nhờ người.",
  alternates: { canonical: "/van-de" },
};

export default function ProblemsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/van-de", label: "Vấn đề thường gặp" }]}
        title="Vấn đề thường gặp trên máy Windows"
        lead="Mỗi trang ghi dấu hiệu, nguyên nhân, cách tự làm an toàn và khi nào nên nhờ người. Tự làm được thì cứ làm."
      />
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <ProblemCards />
        <div className="reveal mt-8 rounded-xl bg-slate-50 p-6 text-sm">
          <p className="font-semibold text-slate-900">{remoteScope.can}</p>
          <p className="mt-1 text-slate-600">{remoteScope.cannot}</p>
        </div>
      </section>
      <FinalCta />
      <RevealObserver />
    </>
  );
}
