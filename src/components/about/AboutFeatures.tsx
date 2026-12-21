import SectionHeading from "@/components/SectionHeading";
import { PillarIcon } from "@/components/icons";
import { aboutFeatures } from "@/data/about";

export default function AboutFeatures() {
  return (
    <section id="features" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="Inside the app"
          title="Four connected ways to move forward."
          subtitle="Explore each area on its own, or use them together as your goals change."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {aboutFeatures.map((feature) => (
            <article key={feature.id} className="rounded-[24px] border border-line bg-card p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-bg2 text-plum">
                  <PillarIcon id={feature.id} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-plum">{feature.number} / HerFit feature</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">{feature.name}</h3>
                </div>
              </div>
              <p className="mt-5 text-[15px] font-medium leading-relaxed text-ink">{feature.intro}</p>
              <ul className="mt-4 space-y-3">
                {feature.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-relaxed text-mut">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-plum" />
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-bg px-4 py-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-plum">How it helps</p>
                <p className="mt-1 text-sm leading-relaxed text-mut">{feature.benefit}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
