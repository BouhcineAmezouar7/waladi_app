import { setRequestLocale } from "next-intl/server";
import { AcademicSection } from "@/components/landing/academic/AcademicSection";
import { CTASection } from "@/components/landing/cta/CTASection";
import { FamilySection } from "@/components/landing/family/FamilySection";
import { FAQSection } from "@/components/landing/faq/FAQSection";
import { Footer } from "@/components/landing/footer/Footer";
import { HeroSection } from "@/components/landing/hero/HeroSection";
import { HowItWorksSection } from "@/components/landing/how-it-works/HowItWorksSection";
import { Navbar } from "@/components/landing/navbar/Navbar";
import { ForSchoolsSection } from "@/components/landing/schools/ForSchoolsSection";
import { ServicesSection } from "@/components/landing/services/ServicesSection";
import { BusTrackingSection } from "@/components/landing/transport/BusTrackingSection";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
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
