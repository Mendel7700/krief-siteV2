import CabinetSection from "../components/CabinetSection";
import Contact from "../components/Contact";
import Domaines from "../components/Domaines";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import LocalSeoSection from "../components/LocalSeoSection";
import MediaSection from "../components/MediaSection";
import MethodSection from "../components/MethodSection";
import Navbar from "../components/Navbar";
import StickyCall from "../components/StickyCall";
import Temoignages from "../components/Temoignages";
import TrustBar from "../components/TrustBar";
import UrgencySection from "../components/UrgencySection";
import WhyClientsSection from "../components/WhyClientsSection";
import { faqItems } from "../lib/data";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <CabinetSection />
        <WhyClientsSection />
        <MethodSection />
        <Domaines />
        <MediaSection />
        <UrgencySection />
        <Temoignages />
        <FAQ />
        <LocalSeoSection />
        <Contact />
      </main>
      <Footer />
      <StickyCall />
    </>
  );
}
