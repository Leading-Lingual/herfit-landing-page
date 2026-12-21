import Button from "@/components/Button";

export default function AboutCta() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="rounded-[28px] bg-band px-6 py-10 text-white sm:px-10 md:flex md:items-center md:justify-between md:gap-10 md:px-12 md:py-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Your next step starts here</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Make room for every part of your growth.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">Explore the HerFit experience and find the areas that support where you are today.</p>
          </div>
          <div className="mt-7 shrink-0 md:mt-0">
            <Button href="/#join" variant="light">Get started with HerFit</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
