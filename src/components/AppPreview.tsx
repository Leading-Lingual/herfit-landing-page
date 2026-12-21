import SectionHeading from "./SectionHeading";
import { appFeatures } from "@/data/content";

export default function AppPreview() {
  return (
    <section id="why" className="py-16 md:py-22">
      <div className="mx-auto grid max-w-280 items-center gap-14 px-6">
        <div>
          <SectionHeading
            isDark
            eyebrow="Why HerFit"
            title="One place for her health, safety, and growth."
            subtitle="HerFit brings women’s wellbeing, personal safety, career opportunities, and financial growth together in a single app. Designed for women at different stages of life, it makes practical tools and guidance easier to find, helping you focus on what matters now and take your next step with confidence."
          />

          <ul className="mt-7 grid gap-4">
            {appFeatures.map((feature, index) => (
              <li key={feature.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 grid size-6.5 flex-none place-items-center rounded-full bg-btn text-[13px] font-bold text-bg">
                  {index + 1}
                </span>

                <div>
                  <b className="block text-base text-bg">{feature.title}</b>
                  <span className="text-[14.5px] text-[#96739c]">{feature.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="col-span-2 rounded-[18px] bg-band p-4.5 text-white">
            <b className="block text-[15px]">Support that moves with you</b>
            <span className="text-[13px] text-white/80">
              From understanding your wellbeing to finding opportunities, HerFit keeps useful resources for your changing goals together.
            </span>
          </div>

          {/* {appTiles.map((tile) => (
            <div
              key={tile.title}
              className="rounded-[18px] border border-line bg-card p-4.5"
            >
              <b className="mb-0.5 block text-[15px]">{tile.title}</b>
              <span className="text-[13px] text-mut">{tile.text}</span>
            </div>
          ))} */}
        </div>
      </div>
    </section>
  );
}
