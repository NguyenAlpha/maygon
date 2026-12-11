# Roadmap

## MVP

- [x] Base project Next.js + pnpm trong `apps/web`
- [x] Đặc tả landing page: thương hiệu, gói, giá, bố cục ([product/landing-page.md](product/landing-page.md))
- [x] Thông tin liên hệ, gói dịch vụ và giá đặt ở một file nội dung chung (`apps/web/src/content/site.ts`, không dùng env)
- [x] Landing page theo đặc tả
- [x] Nút gọi điện (`tel:`) và nút Zalo (`https://zalo.me/<số>`), nổi ở góc màn hình trên mọi trang
- [x] Dịch vụ xử lý lẻ (sửa lỗi, cài phần mềm, cấu hình): 99.000đ / 49.000đ
- [x] Phần "Người trực tiếp làm" (ảnh, giới thiệu), giờ làm việc, cách thanh toán
- [ ] Thay ảnh nhìn thẳng vào ống kính (`apps/web/src/assets/owner.jpg`)
- [x] Logo MG (thiết kế bằng Claude Design, giữ nguyên bản so le), header / footer, favicon, apple-icon
- [ ] Ảnh chia sẻ (Open Graph)
- [ ] Deploy

## Sau MVP (chưa chốt)

- Form "Để lại số, mình gọi lại": Server Action gửi thông báo qua Telegram bot, chưa cần database.
  - 3 ô: số điện thoại (bắt buộc), tên, vấn đề của máy (chọn nhanh).
  - Chống spam bằng honeypot và kiểm tra định dạng số Việt Nam.
  - Ghi rõ mục đích dùng số điện thoại (Nghị định 13/2023 về dữ liệu cá nhân).
  - Token bot để trong biến môi trường. Trang không còn xuất tĩnh thuần được, cần host có server (Vercel).
- Form đặt lịch
- Trang admin
