import { Footer } from "@/components/treatments/Footer";
import { Header } from "@/components/treatments/Header";
import HeroSection from "@/components/treatments/hero-section";
import ServicesBar from "@/components/treatments/services-bar";
import FeaturedSection from "@/components/treatments/featured-section";
import BeforeAfterSection from "@/components/treatments/before-after-section";
import DoctorSection from "@/components/treatments/doctor-section";
import FinalCtaSection from "@/components/treatments/final-cta-section";
import FaqSection from "@/components/treatments/faq-section";
import InfoBanner from "@/components/treatments/info-banner";
// import SpotlightSection from "@/components/treatments/spotlight-section";
import PopularToursSection from "@/components/treatments/popular-tours-section";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-[66px] md:pt-[80px]">
        <HeroSection />
        <ServicesBar />
        <FeaturedSection />
        <BeforeAfterSection />
        <PopularToursSection />
        <DoctorSection />
        <InfoBanner />
        {/* <SpotlightSection /> */}
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
