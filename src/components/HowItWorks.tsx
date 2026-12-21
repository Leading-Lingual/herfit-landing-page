import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { steps } from "@/data/content";

export default function HowItWorks() {
  return (
    <section id="story" className="py-16 md:py-[88px]">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          isDark
          eyebrow="How it works"
          title="Your space. Your control."
          subtitle="Three simple steps from sign-up to a HerFit that feels like yours."
        />
        <div className="mt-11 grid gap-[22px] md:grid-cols-3">
          {steps.map((s, i) => (
            <article
              key={s.title}
              className="overflow-hidden rounded-3xl border border-line bg-card"
            >
              <div className="relative aspect-[1/.95] bg-white">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  className="size-full object-cover object-[center_40%]"
                />
              </div>
              <div className="px-6 pb-[26px] pt-[22px]">
                <small className="text-xs font-bold tracking-[0.12em] text-plum">
                  STEP {i + 1}
                </small>
                <h3 className="mb-1.5 mt-1.5 text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="text-[14.5px] text-mut">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
