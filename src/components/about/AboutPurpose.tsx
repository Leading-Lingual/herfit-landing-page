export default function AboutPurpose() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-6 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-plum">Why we built it</p>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">More connected support for everyday life.</h2>
        </div>
        <div className="space-y-5 text-[16px] leading-relaxed text-mut">
          <p>
            Women often have to look in different places for health information, safety resources, career guidance, and financial support. HerFit brings these parts of life together so it is easier to find a useful next step without having to navigate everything alone.
          </p>
          <p>
            The app aims to make personal growth feel practical and approachable: clear resources, helpful prompts, and tools that can meet you at different stages of life. HerFit is designed to support your decisions, not make them for you.
          </p>
          <p>
            Whether you are studying, starting a career, running a business, or growing a family, you can shape your experience around what matters to you now and return to other areas when you are ready.
          </p>
        </div>
      </div>
    </section>
  );
}
