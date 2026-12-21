type Props = { eyebrow: string; title: string; subtitle?: string, isDark?:boolean };

export default function SectionHeading({ eyebrow, title, subtitle, isDark }: Props) {
  return (
    <div>
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.16em] ${isDark?"text-[#96739c]":"text-plum"}`}>{eyebrow}</p>
      <h2 className={`mb-3.5 text-[clamp(28px,3.6vw,40px)] font-extrabold leading-[1.15] tracking-tight ${isDark?"text-band":"text-plum"}`}>{title}</h2>
      {subtitle && <p className={`max-w-[560px] text-[17px] ${isDark?"text-[#96739c]":"text-mut"}`}>{subtitle}</p>}
    </div>
  );
}
