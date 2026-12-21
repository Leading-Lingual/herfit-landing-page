import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { aboutSteps } from "@/data/about";

export default function AboutHowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-bg py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="How it works"
          title="A personal space, shaped around you."
          subtitle="Start with what matters today and let your HerFit experience grow with you."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {aboutSteps.map((step) => (
            <article key={step.number} className="rounded-[22px] border border-line bg-card p-6 sm:p-7">
              <span className="font-bold text-plum">{step.number}</span>
              <h3 className="mt-4 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mut">{step.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <Link href="/#pillars" className="text-sm font-semibold text-plum underline decoration-plum/40 underline-offset-4 hover:decoration-plum">
            See how HerFit brings the four areas together
          </Link>
        </div>
      </div>
    </section>
  );
}
