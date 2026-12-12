# 0002. Chuyển từ một trang sang nhiều trang, nội dung trang vấn đề lấy từ dữ liệu

## Bối cảnh

Khách không tìm "tối ưu Windows", họ tìm vấn đề đang gặp (ổ C đầy, máy chậm, lỗi OneDrive...). Một trang duy nhất không thể lên Google cho từng vấn đề, và không có chỗ cho trang dùng khi vận hành (hướng dẫn kết nối, chính sách).

## Quyết định

- Header, footer và nút liên hệ nổi đặt trong `app/layout.tsx`, dùng chung cho mọi trang. Link điều hướng dùng `next/link`. Mục chưa có trang riêng trỏ về khối trên trang chủ (`/#bang-gia`).
- Trang vấn đề là một route động `app/van-de/[slug]`, nội dung ở `src/content/problems.ts`, mọi slug được tạo sẵn lúc build bằng `generateStaticParams`. Thêm trang vấn đề = thêm một mục dữ liệu, không viết giao diện mới.
- Trang vấn đề không ghi giá trực tiếp. Giá lấy từ `site.ts` theo id gói, để đổi giá chỉ sửa một chỗ.
- Khoảng chừa cho header dính dùng `scroll-padding-top` trên `html` (theo tài liệu Next.js), không dùng `scroll-margin-top` trên từng khối. Cách này áp dụng cho cả link `#id` lẫn cuộn khi chuyển trang.
- `RevealObserver` (hiệu ứng bay lên) đặt trong từng trang có dùng class `.reveal`, không đặt ở layout, để chạy lại mỗi lần chuyển trang.
- Tên miền chính thức (`siteUrl` trong `site.ts`) dùng cho `metadataBase`, `sitemap.ts`, `robots.ts`.

## Hệ quả

- Đường dẫn vấn đề không có trong dữ liệu (ví dụ `/van-de/abc`) hiện trang 404 kèm `noindex`, nhưng mã HTTP là 200 vì Cache Components gửi phần khung trang trước (hành vi được ghi trong tài liệu Next.js). Google không lập chỉ mục các trang này.
- Trang không phải trang vấn đề phải tự thêm vào danh sách trong `sitemap.ts`.
