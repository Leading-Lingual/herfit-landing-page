import Button from "./Button";

export default function FinalCta() {
  return (
    <section id="join" className="pb-16 md:pb-22">
      <div className="mx-auto max-w-280 px-6">
        <div className="relative overflow-hidden rounded-4xl bg-band px-8 py-16 text-center text-white">
          <div aria-hidden className="absolute -left-20 -top-24 size-75 rounded-full bg-[radial-gradient(circle,rgb(203_192_221/0.35),transparent_70%)]" />
          <div aria-hidden className="absolute -bottom-28 -right-24 size-75 rounded-full bg-[radial-gradient(circle,rgb(203_192_221/0.35),transparent_70%)]" />
          <h2 className="relative mb-3.5 text-[clamp(28px,3.6vw,40px)] font-extrabold leading-[1.15] tracking-tight">Your next step starts here.</h2>
          <p className="relative mx-auto mb-7 max-w-120 text-white/80">Build a healthier, safer and more independent future, at your own pace.</p>
          <div className="relative">
            <Button href="https://forms.gle/LWJWMqGoeDQ9dPP86" variant="light">Get in touch</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
