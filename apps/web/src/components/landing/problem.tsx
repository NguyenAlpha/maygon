const common = [
  "Xoá file tạm, cache trình duyệt",
  "Tắt bớt phần mềm tự chạy",
  "Gỡ phần mềm bằng trình gỡ cài đặt",
];

const deep = [
  "Dấu vết phần mềm đã gỡ: mục khởi động, tác vụ hẹn giờ, service, menu chuột phải, thư mục sót lại",
  "Dữ liệu từng app đang chiếm chỗ, app nào nên dọn, app nào nên gỡ",
  "Máy lập trình: cache VS Code, Docker phình to, PATH rối, một lệnh nhiều phiên bản",
  "Phần mềm nào phù hợp với cách bạn dùng máy, hợp pháp, không crack",
];

export function Problem() {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="reveal max-w-2xl text-3xl font-bold tracking-tight">App tối ưu làm tốt phần chung. Phần còn lại thì không.</h2>
        <p className="reveal mt-4 max-w-2xl text-slate-600">
          Máy Gọn vẫn dùng các công cụ tốt nhất cho phần chung (optimizerDuck, FluentCleaner, Revo Uninstaller), rồi
          làm tiếp phần chuyên sâu bằng bộ công cụ tự viết.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md">
            <h3 className="font-semibold text-slate-500">App dọn dẹp thường làm</h3>
            <ul className="mt-4 space-y-3">
              {common.map((item) => (
                <li key={item} className="flex gap-3 text-slate-600">
                  <span aria-hidden="true">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-xl border-2 border-brand-500 bg-white p-6 shadow-lg shadow-brand-500/10 transition hover:shadow-xl">
            <h3 className="font-semibold text-brand-700">Máy Gọn làm thêm</h3>
            <ul className="mt-4 space-y-3">
              {deep.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-brand-500">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
