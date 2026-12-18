import AppPreview from "@/components/AppPreview";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Pillars from "@/components/Pillars";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* <Pillars /> */}
        <AppPreview />
        <HowItWorks />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
