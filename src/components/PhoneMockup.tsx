import Image from "next/image";

function Chip({ icon, label, className }: { icon: string; label: string; className: string }) {
  return (
    <div className={`absolute flex animate-float items-center gap-2.5 rounded-2xl border border-line bg-card px-3.5 py-2.5 text-[13px] font-semibold shadow-[0_14px_30px_-12px_rgb(59_26_55/0.35)] motion-reduce:animate-none ${className}`}>
      <span className="grid size-[30px] place-items-center rounded-[9px] bg-bg2 text-plum" aria-hidden>{icon}</span>
      {label}
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="relative order-2 flex justify-center py-6 md:order-none">
      <div aria-hidden className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--lav),transparent_68%)] opacity-80" />
      <div className="relative w-[290px] overflow-hidden rounded-[44px] border-[9px] border-[#1c1420] bg-[#fdf5f2] shadow-[0_40px_70px_-20px_rgb(59_26_55/0.45)]">
        <Image
          src="/images/dashboard.jpg"
          alt="HerFit home dashboard showing cycle tracking, fitness, nutrition and career"
          width={560}
          height={1343}
          priority
          className="w-full [mask-image:linear-gradient(#000_82%,transparent)]"
        />
      </div>
      <Chip icon="◐" label="Follicular phase · Day 6" className="left-0 top-[22%] md:-left-1.5" />
      <Chip icon="✓" label="Safety support on" className="right-0 top-[52%] [animation-delay:-3s] md:-right-2.5" />
    </div>
  );
}
