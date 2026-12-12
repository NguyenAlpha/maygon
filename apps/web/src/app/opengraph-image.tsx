import { ogAlt, ogSize, renderOgImage } from "@/components/og-image";
import { brand } from "@/content/site";

// Ảnh chia sẻ mặc định cho mọi trang (trang vấn đề có ảnh riêng).
export const alt = ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Dọn máy tính, sửa lỗi Windows từ xa",
    // Bỏ dấu chấm cuối và giảm cỡ chữ để khẩu hiệu nằm gọn trên một dòng.
    title: brand.tagline.replace(/\.$/, ""),
    titleSize: 54,
    lead: "Báo cáo trước – sau cho từng máy. Xong việc mới thanh toán.",
  });
}
