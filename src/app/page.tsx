import { AcquisitionOpportunity } from "@/components/AcquisitionOpportunity";
import { DomainShowcase } from "@/components/DomainShowcase";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { PremiumFeatures } from "@/components/PremiumFeatures";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Testimonials } from "@/components/Testimonials";
import { ValuePillars } from "@/components/ValuePillars";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WhyPremium } from "@/components/WhyPremium";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main id="main-content">
        <Hero />
        <DomainShowcase />
        <ValuePillars />
        <WhyPremium />
        <PremiumFeatures />
        <Testimonials />
        <AcquisitionOpportunity />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </SmoothScroll>
  );
}
