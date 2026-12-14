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
    <section id="quy-trinh" className="bg-slate-900 text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="reveal text-3xl font-bold tracking-tight">Làm việc như một buổi khám bệnh</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="reveal relative">
              {/* Đường nối sang bước kế tiếp, chỉ hiện khi các bước nằm cùng hàng. */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-14 hidden h-px w-[calc(100%-2.5rem)] bg-slate-700 md:block"
                />
              )}
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-slate-900">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
