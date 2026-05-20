import Hero from "@/components/home/hero";
import Stats from "@/components/home/stats";
import FeaturedJobs from "@/components/home/featured-jobs";
import Countries from "@/components/home/countries";
import Process from "@/components/home/process";
import Testimonials from "@/components/home/testimonials";
import CTA from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Stats />

      <FeaturedJobs />

      <Countries />

      <Process />

      <Testimonials />

      <CTA />
    </>
  );
}

