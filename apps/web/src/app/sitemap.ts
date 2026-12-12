import type { MetadataRoute } from "next";
import { problems } from "@/content/problems";
import { siteUrl } from "@/content/site";

// Danh sách trang cho Google. Thêm trang mới (không phải trang vấn đề) thì thêm đường dẫn vào đây.
const pages = ["", "/van-de", "/bao-cao-mau", "/huong-dan-ket-noi", "/chinh-sach"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...problems.map((problem) => `/van-de/${problem.slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
