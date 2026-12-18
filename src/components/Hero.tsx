import Image from "next/image";
import Button from "./Button";
import PhoneMockup from "./PhoneMockup";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <header id="top" className="overflow-hidden pb-6 pt-9 md:pt-16">
      <div className="mx-auto grid max-w-280 items-center gap-12 px-6 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <Image
            src="/images/wordmark.png"
            alt="HERFIT"
            width={700}
            height={160}
            priority
            className="mb-5.5 w-[min(420px,80%)] dark:filter-[invert(1)_hue-rotate(180deg)_brightness(1.4)]"
          />
          <h1 className="mb-4.5 text-[clamp(34px,5vw,54px)] font-extrabold leading-[1.08] tracking-tight">
            Everything she needs, <span className="text-plum">in one place.</span>
          </h1>
          <p className="mb-7 max-w-130 text-lg text-mut">{hero.lede}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="#join">Find your fit →</Button>
            <Button href="#app" variant="ghost">Explore Herfit</Button>
          </div>
          <p className="mt-8.5 text-xs font-bold tracking-[0.16em] text-plum">{hero.tagline}</p>
        </div>
        <PhoneMockup />
      </div>
    </header>
  );
}
