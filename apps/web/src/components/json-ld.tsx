// Dữ liệu có cấu trúc (schema.org) cho Google. Thay "<" để chuỗi trong dữ liệu không đóng được thẻ script (theo hướng dẫn JSON-LD của Next.js).
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
