import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero";
import { ServicesSection } from "@/components/landing/services";
import { BusTrackingSection } from "@/components/landing/transport";
import { FamilySection } from "@/components/landing/family";
import { AcademicSection } from "@/components/landing/academic";
import { HowItWorksSection } from "@/components/landing/how-it-works";
import { ForSchoolsSection } from "@/components/landing/schools";
import { FAQSection } from "@/components/landing/faq";
import { CTASection } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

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
