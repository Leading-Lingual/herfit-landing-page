import AboutAudience from "@/components/about/AboutAudience";
import AboutFeatures from "@/components/about/AboutFeatures";
import AboutHero from "@/components/about/AboutHero";
import AboutHowItWorks from "@/components/about/AboutHowItWorks";
import AboutPurpose from "@/components/about/AboutPurpose";
import FinalCta from "@/components/FinalCta";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutPurpose />
      <AboutAudience />
      <AboutFeatures />
      <AboutHowItWorks />
      <section className="pt-8 md:pt-16">
        <FinalCta />
      </section>
    </main>
  );
}
