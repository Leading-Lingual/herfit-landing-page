import SectionHeading from "@/components/SectionHeading";
import { PillarIcon } from "@/components/icons";
import { aboutFeatures } from "@/data/about";

export default function AboutFeatures() {
  return (
    <section id="features" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          isDark
          eyebrow="App features"
          title="Support for the parts of life that shape your future."
          subtitle="Each HerFit area gives you a place to find relevant tools, guidance, and next steps. Explore one at a time or move between them as your priorities change."
        />

        <div className="mt-12 space-y-6 md:mt-16 md:space-y-8">
          {aboutFeatures.map((feature) => (
            <article
              key={feature.id}
              className="grid gap-7 rounded-[26px] border border-line bg-card p-6 sm:p-9 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-12 md:p-10"
            >
              <div>
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-bg2 text-plum">
                    <PillarIcon id={feature.id} />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-plum">
                    Feature {feature.number}
                  </p>
                </div>
                <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                  {feature.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-mut">
                  {feature.intro}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-plum">
                  What you can do
                </h4>
                <ul className="mt-4 space-y-4">
                  {feature.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-3 text-[15px] leading-relaxed text-mut"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-2 shrink-0 rounded-full bg-plum"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-l-2 border-plum/40 pl-4">
                  <h4 className="text-sm font-bold text-ink">
                    How this supports you
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-mut">
                    {feature.benefit}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
