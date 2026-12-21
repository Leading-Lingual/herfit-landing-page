import Button from "./Button";
import SectionHeading from "./SectionHeading";
import { PillarIcon } from "./icons";
import { pillars } from "@/data/content";

export default function Pillars() {
  return (
    <section id="pillars" className="py-16 md:py-[88px] bg-bg">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="Made to fit your life"
          title="Four parts of life. One calm space."
          subtitle="Whether you’re studying, building a career or running a business, HerFit adapts to your goals and stage of life."
        />
        <div className="mt-11 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <article
              key={p.id}
              className="rounded-[22px] border border-line bg-card p-[26px] transition hover:-translate-y-1 hover:shadow-[0_22px_40px_-22px_rgb(59_26_55/0.4)]"
            >
              <div
                className={`mb-[18px] grid size-[52px] place-items-center rounded-2xl ${p.tone}`}
              >
                <PillarIcon id={p.id} />
              </div>
              <h3 className="mb-1.5 text-lg font-semibold">{p.title}</h3>
              <p className="text-[14.5px] text-mut">{p.text}</p>
            </article>
          ))}
        </div>
        <div className="pt-8 flex items-center justify-center w-full">
          <Button href="/about">Learn more</Button>
        </div>
      </div>
    </section>
  );
}
