const steps = [
  {
    title: "Khám máy",
    body: "Kết nối từ xa qua UltraViewer, AnyDesk hoặc Quick Assist có sẵn trên Windows. Công cụ khám chỉ đọc, không thay đổi gì trên máy. Miễn phí.",
  },
  {
    title: "Báo cáo và báo giá",
    body: "Bạn nhận báo cáo chỉ rõ từng vấn đề, gói đề xuất và các chỉ số sẽ cải thiện. Bạn đồng ý mới làm.",
  },
  {
    title: "Xử lý",
    body: "Sao lưu trước khi sửa, khôi phục được nếu cần. Bạn ngồi xem toàn bộ và có thể dừng bất cứ lúc nào.",
  },
  {
    title: "Báo cáo sau",
    body: "So sánh trước – sau bằng con số. Bạn hài lòng mới thanh toán, kèm tư vấn cách dùng để máy gọn lâu.",
  },
];

export function Process() {
  return (
    <section id="quy-trinh" className="scroll-mt-16 border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="reveal text-3xl font-bold tracking-tight">Làm việc như một buổi khám bệnh</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="reveal rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md">
              <span className="text-sm font-semibold text-emerald-700">Bước {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
