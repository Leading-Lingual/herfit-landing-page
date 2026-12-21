import SectionHeading from "@/components/SectionHeading";
import { aboutAudiences } from "@/data/about";

export default function AboutAudience() {
  return (
    <section className="bg-bg py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="Who HerFit is for"
          title="Built around the many stages of her life."
          subtitle="HerFit is for women looking for practical, personal support as their needs and priorities evolve."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutAudiences.map((audience, index) => (
            <article key={audience.title} className="rounded-[22px] border border-line bg-card p-6">
              <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-bg2 text-sm font-bold text-plum">0{index + 1}</span>
              <h3 className="text-lg font-semibold text-ink">{audience.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mut">{audience.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
