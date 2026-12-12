import { ogSize, renderOgImage } from "@/components/og-image";
import { getProblem, problems } from "@/content/problems";
import { brand } from "@/content/site";

// Ảnh chia sẻ riêng cho từng trang vấn đề, mang tiêu đề của trang.
export const alt = `Vấn đề thường gặp trên máy Windows — ${brand.name}`;
export const size = ogSize;
export const contentType = "image/png";

// Dựng sẵn ảnh cho mọi trang vấn đề lúc build, không phải tạo lại mỗi lần có người chia sẻ link.
export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const problem = getProblem((await params).slug);
  return renderOgImage({
    eyebrow: "Vấn đề thường gặp trên máy Windows",
    title: problem?.card.title ?? "Vấn đề thường gặp",
    lead: "Cách tự xử lý an toàn, và khi nào nên nhờ người làm.",
  });
}
