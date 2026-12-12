# Roadmap

## MVP

- [x] Base project Next.js + pnpm trong `apps/web`
- [x] Đặc tả landing page: thương hiệu, gói, giá, bố cục ([product/landing-page.md](product/landing-page.md))
- [x] Thông tin liên hệ, gói dịch vụ và giá đặt ở một file nội dung chung (`apps/web/src/content/site.ts`, không dùng env)
- [x] Landing page theo đặc tả
- [x] Nút gọi điện (`tel:`) và nút Zalo (`https://zalo.me/<số>`), nổi ở góc màn hình trên mọi trang
- [x] Dịch vụ xử lý lẻ (sửa lỗi, cài phần mềm, cấu hình): 99.000đ / 49.000đ
- [x] Khối "Bạn đang gặp chuyện nào" (bán theo triệu chứng) và ranh giới dịch vụ: chỉ nhận khi máy còn vào Windows và có mạng
- [x] Phần "Người trực tiếp làm" (ảnh, giới thiệu), giờ làm việc, cách thanh toán
- [ ] Thay ảnh nhìn thẳng vào ống kính (`apps/web/src/assets/owner.jpg`)
- [x] Logo MG (thiết kế bằng Claude Design, giữ nguyên bản so le), header / footer, favicon, apple-icon
- [x] Nhiều trang: header, footer, nút nổi dùng chung ở layout; link điều hướng trỏ được từ mọi trang ([decisions/0002-multi-page-content.md](decisions/0002-multi-page-content.md))
- [x] Trang "Vấn đề thường gặp" `/van-de` và 6 trang chi tiết `/van-de/<slug>` (nội dung ở `apps/web/src/content/problems.ts`)
- [x] Trang `/huong-dan-ket-noi` (UltraViewer), `/chinh-sach` (dịch vụ, bảo hành, dữ liệu cá nhân), `/bao-cao-mau`
- [x] `sitemap.xml`, `robots.txt`, tên miền chính thức `maygon.vn` (`siteUrl` trong `site.ts`)
- [ ] Thêm ảnh chụp màn hình UltraViewer vào trang hướng dẫn kết nối
- [x] Ảnh chia sẻ (Open Graph) tạo bằng code: ảnh chung + ảnh riêng cho từng trang vấn đề (font Be Vietnam Pro TTF trong `apps/web/src/assets/fonts`, giấy phép OFL)
- [x] SEO: tiêu đề trang chủ có từ khoá, canonical trang chủ, JSON-LD dịch vụ (`ProfessionalService`) và breadcrumb
- [x] Bỏ cam kết "thời gian khởi động" (báo cáo không đo); giờ làm việc ghi rõ cả thứ Bảy, Chủ nhật
- [x] Vercel Web Analytics (gói miễn phí): đếm lượt xem trang ẩn danh, không cookie. Cần bật Web Analytics trong dashboard Vercel sau khi deploy
- Đếm lượt bấm Zalo / Gọi: chưa làm (gói miễn phí không hỗ trợ). Giai đoạn đầu hỏi khách "biết Máy Gọn từ đâu" qua Zalo
- [ ] Deploy
- [ ] Sau deploy: Google Search Console (gửi sitemap), Google Business Profile (doanh nghiệp không có cửa hàng, khu vực phục vụ TPHCM)

## Sau MVP (chưa chốt)

- Form "Để lại số, mình gọi lại": Server Action gửi thông báo qua Telegram bot, chưa cần database.
  - 3 ô: số điện thoại (bắt buộc), tên, vấn đề của máy (chọn nhanh).
  - Chống spam bằng honeypot và kiểm tra định dạng số Việt Nam.
  - Ghi rõ mục đích dùng số điện thoại (Nghị định 13/2023 về dữ liệu cá nhân).
  - Token bot để trong biến môi trường. Trang không còn xuất tĩnh thuần được, cần host có server (Vercel).
- Tách trang "Lỗi Office, OneDrive, Windows Update" thành 3 trang riêng khi Search Console cho thấy người ta tìm riêng từng lỗi.
- Câu chuyện khách thật kèm số liệu trước – sau (khi khách đồng ý).
- Dịch vụ "Chuyển máy mới": chuyển phần mềm (winget), cấu hình, Git, SSH, biến môi trường, font từ máy cũ sang máy mới. Dữ liệu lớn khách tự chép qua USB / OneDrive. Ứng viên dịch vụ thứ hai sau khi MVP có khách.
- Form đặt lịch
- Trang admin

## Ý tưởng để sau (chưa làm)

- IT helpdesk thuê ngoài cho văn phòng nhỏ (5–15 máy), gói theo tháng. Hợp khi đã có uy tín; máy in, mạng LAN hay phải đến tận nơi.
- Mở mã một phần nhỏ bộ script trên GitHub để lấy uy tín với lập trình viên. Không bán script pack: lộ công thức, người Việt ít trả tiền cho script.
- App chẩn đoán 1 click (.exe chỉ đọc): chưa làm vì file chưa ký số bị SmartScreen / antivirus chặn và khách ngại chạy file lạ. "Khám máy miễn phí" qua Zalo đang làm vai trò mồi câu.
- Tăng FPS cho game thủ: khó cam kết số liệu vì phụ thuộc phần cứng, khách nhạy giá.
