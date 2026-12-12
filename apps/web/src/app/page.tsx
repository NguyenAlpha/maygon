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
    </>
  );
}
