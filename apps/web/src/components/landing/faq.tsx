const faqs = [
  {
    q: "Làm từ xa có an toàn không?",
    a: "Bạn ngồi xem mọi thao tác trên màn hình và có thể ngắt kết nối bất cứ lúc nào. Xong việc, bạn tắt phần mềm điều khiển từ xa là kết nối chấm dứt.",
  },
  {
    q: "Có bị mất dữ liệu không?",
    a: "Không động vào file cá nhân (tài liệu, ảnh, video). Chỉ dọn rác hệ thống và dấu vết phần mềm. Mọi thay đổi đều được sao lưu trước và khôi phục được.",
  },
  {
    q: "Mất bao lâu?",
    a: "Khám máy khoảng 15–20 phút. Thời gian xử lý tuỳ tình trạng máy, được báo trước khi làm.",
  },
  {
    q: "Tôi cần chuẩn bị gì?",
    a: "Máy có Internet, đăng nhập bằng tài khoản Windows có quyền quản trị. Cài UltraViewer hoặc AnyDesk, hoặc dùng Quick Assist có sẵn trên Windows. Laptop thì cắm sạc.",
  },
  {
    q: "Thanh toán thế nào?",
    a: "Chuyển khoản ngân hàng hoặc ví điện tử, sau khi làm xong và bạn đã xem báo cáo sau.",
  },
  {
    q: "Có cài Office, Windows bản quyền không?",
    a: "Máy Gọn chỉ cài phần mềm miễn phí hoặc phần mềm bạn đã có bản quyền, không cài hay kích hoạt bản lậu. Nếu bạn cần Office, Máy Gọn tư vấn gói bản quyền phù hợp hoặc bộ văn phòng miễn phí hợp pháp.",
  },
  {
    q: "Máy Mac hoặc Linux có làm không?",
    a: "Hiện Máy Gọn chỉ nhận máy Windows.",
  },
  {
    q: "Công ty, trường học có làm không?",
    a: "Có. Nhắn Zalo hoặc gọi điện để được báo giá theo số máy.",
  },
];

export function Faq() {
  return (
    <section id="hoi-dap" className="scroll-mt-16 border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <h2 className="reveal text-3xl font-bold tracking-tight">Hỏi đáp</h2>
        <div className="reveal mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-slate-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
