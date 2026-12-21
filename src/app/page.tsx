import AppPreview from "@/components/AppPreview";
import FinalCta from "@/components/FinalCta";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pillars from "@/components/Pillars";

export default function Home() {
  return (
      <main>
        <Hero />
        <Pillars />
        <AppPreview />
        <HowItWorks />
        <FinalCta />
      </main>
  );
}
