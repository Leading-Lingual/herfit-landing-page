import Image from "next/image";
import Button from "@/components/Button";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-[1.08fr_0.92fr] md:gap-16">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-plum">About HerFit</p>
          <h1 className="max-w-2xl text-[clamp(38px,6vw,64px)] font-extrabold leading-[1.04] tracking-tight text-ink">
            Your health, safety, and growth belong in the same conversation.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mut">
            HerFit is a women-centred app bringing everyday wellbeing, safety support, career opportunities, and financial growth into one personal space. It is designed to make useful guidance easier to find and simpler to fit into life as it is.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#features">Explore the features</Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[28px] bg-bg2">
          <Image
            src="/images/image-of-a-woman.jpg"
            alt="A woman representing the people HerFit is designed to support"
            width={720}
            height={900}
            priority
            className="aspect-[4/4.4] w-full object-cover object-center"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 bg-white/90 p-4 backdrop-blur-sm sm:inset-x-5 sm:bottom-5 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-plum">Made for your whole journey</p>
            <p className="mt-1 text-sm leading-relaxed text-ink">One calm space for the goals, questions, and next steps that make up your life.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
