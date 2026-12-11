// Nội dung có thể đổi của trang: liên hệ, gói dịch vụ, giá.
// Đổi giá: sửa số ở đây rồi deploy lại. Xem docs/product/landing-page.md.

export const brand = {
  name: "Máy Gọn",
  tagline: "Khám và dọn Windows tận gốc, từ xa.",
};

export const contact = {
  phoneDisplay: "0963 944 370",
  phoneHref: "tel:+84963944370",
  zaloHref: "https://zalo.me/0963944370",
};

export const owner = {
  name: "Nhật Nguyên",
  role: "Lập trình viên",
};

export const workingHours = {
  regular: "8:00 – 22:00",
  outside: "Ngoài giờ: hẹn trước ít nhất 1 ngày",
};

export const payment = "Chuyển khoản ngân hàng hoặc ví điện tử, sau khi làm xong";

// Ưu đãi ra mắt cho mọi gói trả phí. Hết ưu đãi: đặt percent = 0.
export const launchPromo = {
  percent: 50,
  note: "cho 20 khách đầu tiên",
};

export type ServicePackage = {
  id: string;
  name: string;
  price: number;
  summary: string;
  features: string[];
  recommended?: boolean;
  // Gói đang thử nghiệm: hiện nhãn Beta và giảm giá riêng, không phụ thuộc ưu đãi ra mắt.
  beta?: { percent: number; note: string };
};

export const packages: ServicePackage[] = [
  {
    id: "co-ban",
    name: "Dọn Cơ bản",
    price: 149_000,
    summary: "Cho máy dùng lâu chưa dọn, cần gọn lại phần chung.",
    features: [
      "Dọn file rác, file tạm, cache",
      "Gỡ phần mềm rác, phần mềm cài kèm",
      "Tắt phần mềm tự chạy không cần thiết",
    ],
  },
  {
    id: "don-sau",
    name: "Dọn Sâu",
    price: 299_000,
    summary: "Dọn tận gốc những gì app tối ưu bỏ sót.",
    features: [
      "Mọi thứ trong gói Dọn Cơ bản",
      "Dọn dấu vết phần mềm đã gỡ: mục khởi động, service, menu chuột phải, thư mục sót",
      "Báo cáo trước và sau để bạn tự so sánh",
    ],
    recommended: true,
  },
  {
    id: "toan-dien",
    name: "Toàn diện",
    price: 499_000,
    summary: "Dọn sâu và tư vấn cách dùng máy gọn lâu dài.",
    features: [
      "Mọi thứ trong gói Dọn Sâu",
      "Tư vấn phần mềm phù hợp: tận dụng Microsoft 365 nếu đã có, hoặc bộ văn phòng miễn phí hợp pháp",
      "Thiết lập OneDrive / sao lưu dữ liệu",
      "Kiểm tra lại sau 30 ngày",
    ],
  },
];

export const devPackage: ServicePackage = {
  id: "dev",
  name: "Máy lập trình viên",
  price: 399_000,
  summary: "Cho máy cài nhiều công cụ lập trình, đầy dần theo thời gian.",
  features: [
    "Mọi thứ trong gói Dọn Sâu",
    "VS Code và các bản fork (Cursor, Windsurf...): cache, extension cũ, dữ liệu project đã xoá",
    "Docker: container, image, volume không dùng, thu nhỏ đĩa ảo",
    "Kiểm tra PATH, lệnh có nhiều phiên bản (python, node, java, CLI AI...)",
  ],
  beta: {
    percent: 50,
    note: "Gói đang thử nghiệm: giảm 50%, đổi lại bạn góp ý để hoàn thiện.",
  },
};

export const extras = [
  {
    name: "Làm tận nơi (TPHCM)",
    price: "+39.000–99.000đ",
    note: "Phí di chuyển theo khoảng cách, báo trước khi đến.",
  },
  {
    name: "Chăm máy định kỳ",
    price: "499.000đ/năm",
    note: "4 lần khám và dọn từ xa trong năm.",
  },
  {
    name: "Doanh nghiệp, trường học",
    price: "Liên hệ",
    note: "Báo giá theo số máy.",
  },
];

// Xử lý lẻ: một mức giá cho mọi việc, không áp dụng ưu đãi ra mắt (giá đã thấp).
export const singleJobs = {
  firstPrice: 99_000,
  nextPrice: 49_000,
  groups: [
    {
      name: "Sửa lỗi phần mềm, Windows",
      examples: [
        "Phần mềm không mở được hoặc tự tắt",
        "Lỗi cập nhật Windows",
        "Mất âm thanh, lỗi hiển thị, lỗi bàn phím",
      ],
    },
    {
      name: "Cài phần mềm",
      examples: [
        "Tối đa 5 phần mềm mỗi lần tính là một việc",
        "Phần mềm học tập, làm việc, lập trình",
        "Chỉ phần mềm miễn phí hoặc bạn đã có bản quyền",
      ],
    },
    {
      name: "Cấu hình",
      examples: [
        "Máy in, máy scan",
        "Email Outlook / Gmail, tài khoản Microsoft",
        "OneDrive, sao lưu dữ liệu, sao lưu Zalo",
        "Gõ tiếng Việt",
      ],
    },
  ],
  notIncluded:
    "Không nhận cài hoặc kích hoạt phần mềm lậu. Lỗi phức tạp được báo giá riêng sau khi xem, không xử lý được thì không mất tiền. Lỗi phần cứng cần khám tận nơi.",
};

export function discountPercent(pkg: ServicePackage): number {
  return pkg.beta ? pkg.beta.percent : launchPromo.percent;
}

// Làm tròn xuống tới nghìn đồng: 149.000đ giảm 50% -> 74.000đ.
export function finalPrice(pkg: ServicePackage): number {
  return Math.floor((pkg.price * (100 - discountPercent(pkg))) / 100 / 1000) * 1000;
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}
