# 0001. Cấu trúc project và quản lý gói

- Ngày: 2026-12-11
- Trạng thái: Đã chấp nhận

## Bối cảnh

Winboost bắt đầu là một web MVP giới thiệu dịch vụ tối ưu Windows. Khách vào xem và liên hệ qua số điện thoại hoặc Zalo. Sau này có thể mở rộng, nhưng hiện tại chỉ có web.

## Quyết định

- Dùng Next.js (App Router, TypeScript, Tailwind, `src/`), đặt trong `apps/web`.
- Dùng pnpm để quản lý gói, không dùng npm.
- `apps/web` là project độc lập: `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` (chỉ chứa `allowBuilds`) và `node_modules` đều nằm trong `apps/web`. Root không có workspace pnpm.
- Git repo đặt ở root.

## Hệ quả

- Chạy mọi lệnh trong `apps/web` (`cd apps/web && pnpm dev`).
- Các tính năng web mở rộng (admin, đặt lịch, API nhỏ) thêm thẳng vào `apps/web` bằng route group.
- Khi có app JS thứ hai (ví dụ tool desktop cho khách), chuyển sang pnpm workspace ở root: đưa `pnpm-workspace.yaml` và lockfile lên root, khai báo `packages: [apps/*]`.
