const promises = [
  {
    title: "Khám miễn phí, báo giá trước",
    body: "Báo cáo khám ghi rõ các chỉ số sẽ cải thiện: thời gian khởi động, dung lượng trống ổ C, số phần mềm tự chạy.",
  },
  {
    title: "Xong việc mới thanh toán",
    body: "Bạn xem báo cáo sau, hài lòng mới chuyển khoản. Không xử lý được thì không mất tiền.",
  },
  {
    title: "Bảo hành 7 ngày",
    body: "Vấn đề đã xử lý quay lại trong 7 ngày thì xử lý lại miễn phí.",
  },
  {
    title: "Hoàn tiền 100%",
    body: "Nếu đã xử lý lại mà các chỉ số ghi trong báo cáo khám vẫn không đạt.",
  },
];

const safety = [
  "Sao lưu trước khi sửa, khôi phục được",
  "Bạn ngồi xem toàn bộ, ngắt kết nối bất cứ lúc nào",
  "Không động vào file cá nhân của bạn",
  "Chỉ dùng phần mềm hợp pháp, không crack",
];

export function Guarantee() {
  return (
    <section id="cam-ket" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-16 md:py-24">
      <h2 className="reveal text-3xl font-bold tracking-tight">Cam kết rõ ràng, đo được bằng con số</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((promise) => (
          <div key={promise.title} className="reveal rounded-xl border border-slate-200 p-6 transition hover:shadow-md">
            <h3 className="font-semibold">{promise.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{promise.body}</p>
          </div>
        ))}
      </div>
      <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
        {safety.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="font-bold text-emerald-600">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-sm text-slate-500">
        Bảo hành và hoàn tiền không áp dụng cho: lỗi hoặc giới hạn phần cứng (đã báo khi khám, khi đó không nhận gói
        dọn), vấn đề do cài phần mềm mới, phần mềm crack hoặc nhiễm virus sau khi làm xong, hạng mục ngoài báo giá, phí
        di chuyển khi làm tận nơi.
      </p>
    </section>
  );
}
