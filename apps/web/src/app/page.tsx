import { FloatingContact } from "@/components/contact";
import { Faq } from "@/components/landing/faq";
import { FinalCta, Footer } from "@/components/landing/footer";
import { Guarantee } from "@/components/landing/guarantee";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Owner } from "@/components/landing/owner";
import { Pricing } from "@/components/landing/pricing";
import { Problem } from "@/components/landing/problem";
import { Process } from "@/components/landing/process";
import { SampleReport } from "@/components/landing/sample-report";
import { SingleJobs } from "@/components/landing/single-jobs";
import { RevealObserver } from "@/components/reveal-observer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Process />
        <SampleReport />
        <Owner />
        <Pricing />
        <SingleJobs />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
      <RevealObserver />
    </>
  );
}
