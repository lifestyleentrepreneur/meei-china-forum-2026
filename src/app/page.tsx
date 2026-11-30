import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import Recap2026Section from "@/components/sections/Recap2026Section";
import FocusSectorsSection from "@/components/sections/FocusSectorsSection";
import AboutSection from "@/components/sections/AboutSection";
import PastEventsGallery from "@/components/sections/PastEventsGallery";
import SpeakersSection from "@/components/sections/SpeakersSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhoShouldAttendSection from "@/components/sections/WhoShouldAttendSection";
import PricingSection from "@/components/sections/PricingSection";
import ProgrammeSection from "@/components/sections/ProgrammeSection";
import CtaSection from "@/components/sections/CtaSection";
import CountryRepCtaSection from "@/components/sections/CountryRepCtaSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";

// The homepage is the 2027 landing page. It says plainly what 2027 offers
// first (dates, the week day by day, the five sectors), then proves it with
// the 2026 edition (recap videos, photos, speakers, quotes). Registration
// opened on 1 December 2026: every CTA goes to /register.
// PartnersSection is left out until MEEI confirms real partner logos.
export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero: 2027 dates, venue, positioning, five sectors, register CTA */}
        <HeroSection />

        {/* The 2027 week, day by day, and the venue */}
        <ProgrammeSection />

        {/* Five focus sectors (floats at the Agenda/About boundary) */}
        <FocusSectorsSection />

        {/* About (negative margin slides its background behind the card) */}
        <div className="-mt-[120px]">
          <AboutSection />
        </div>

        {/* Proof: the 2026 edition in two short videos */}
        <Recap2026Section />

        {/* 2026 photo gallery */}
        <PastEventsGallery />

        {/* 2026 speakers */}
        <SpeakersSection />

        {/* 2026 quotes */}
        <TestimonialsSection />

        {/* Who should attend */}
        <WhoShouldAttendSection />

        {/* 2027 pass: price TBA, how registration works */}
        <PricingSection />

        {/* FAQ */}
        <FaqSection />

        {/* Contact */}
        <ContactSection />

        {/* Country representative recruitment CTA */}
        <CountryRepCtaSection />

        {/* Closing CTA */}
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
