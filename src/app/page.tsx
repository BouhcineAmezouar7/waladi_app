import { AcademicSection } from "@/components/landing/AcademicSection";
import { BusTrackingSection } from "@/components/landing/BusTrackingSection";
import { CTASection } from "@/components/landing/CTASection";
import { FamilySection } from "@/components/landing/FamilySection";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";
import { ForSchoolsSection } from "@/components/landing/ForSchoolsSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { Navbar } from "@/components/landing/Navbar";
import { ServicesSection } from "@/components/landing/ServicesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <BusTrackingSection />
        <FamilySection />
        <AcademicSection />
        <HowItWorksSection />
        <ForSchoolsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
