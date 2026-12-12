import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/footer";
import { Guarantee } from "@/components/landing/guarantee";
import { Hero } from "@/components/landing/hero";
import { Owner } from "@/components/landing/owner";
import { Pricing } from "@/components/landing/pricing";
import { Problem } from "@/components/landing/problem";
import { Process } from "@/components/landing/process";
import { SampleReport } from "@/components/landing/sample-report";
import { SingleJobs } from "@/components/landing/single-jobs";
import { Symptoms } from "@/components/landing/symptoms";
import { RevealObserver } from "@/components/reveal-observer";
import { brand, contact, owner, packages, singleJobs, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Thông tin dịch vụ cho Google. Không có địa chỉ vì không có cửa hàng: khu vực phục vụ là TPHCM (tận nơi) và cả nước (từ xa).
const service = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: brand.name,
  description: brand.tagline,
  url: siteUrl,
  logo: `${siteUrl}/apple-icon.png`,
  image: `${siteUrl}/opengraph-image`,
  telephone: contact.phoneHref.replace("tel:", ""),
  priceRange: `${singleJobs.nextPrice.toLocaleString("vi-VN")}đ – ${Math.max(...packages.map((pkg) => pkg.price)).toLocaleString("vi-VN")}đ`,
  areaServed: [
    { "@type": "City", name: "Thành phố Hồ Chí Minh" },
    { "@type": "Country", name: "Việt Nam" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "22:00",
  },
  founder: { "@type": "Person", name: owner.name, jobTitle: owner.role },
  sameAs: [contact.zaloHref],
};

export default function Home() {
  return (
    <>
      <Hero />
      <Symptoms />
      <Problem />
      <Process />
      <SampleReport />
      <Owner />
      <Pricing />
      <SingleJobs />
      <Guarantee />
      <Faq />
      <FinalCta />
      <RevealObserver />
      <JsonLd data={service} />
    </>
  );
}
