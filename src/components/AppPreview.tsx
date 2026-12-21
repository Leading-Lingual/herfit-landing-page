import SectionHeading from "./SectionHeading";
import { appFeatures } from "@/data/content";

export default function AppPreview() {
  return (
    <section id="why" className="py-16 md:py-22">
      <div className="mx-auto grid max-w-280 items-center gap-14 px-6">
        <div>
          <SectionHeading
            isDark
            eyebrow="Why Herfit"
            title="A home that knows how you’re feeling today."
            subtitle="Your personalised HerFit space brings tools, support and resources for your health, safety, career and financial goals together."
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
            <b className="block text-[15px]">Your personalised HerFit space</b>
            <span className="text-[13px] text-white/80">
              Tools, support and resources for your health, safety, career and
              financial goals.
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
