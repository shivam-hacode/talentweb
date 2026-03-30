import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import DetailsSection from "@/components/DetailsSection";
import Workflow from "@/components/Workflow";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <DetailsSection />
      <Workflow />
      <Testimonials />
      <CTA />
    </>
  );
}
