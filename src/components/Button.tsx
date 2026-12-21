import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "light"|"primary";
  size?: "md" | "sm";
};

const variants = {
  solid: "bg-btn text-btnink hover:shadow-[0_10px_24px_rgb(103_57_95/0.28)]",
  ghost: "border-[1.5px] border-line text-ink",
  light: "bg-white text-[#4d2647]",
  primary: "bg-bg text-white"
};

export default function Button({ href, children, variant = "solid", size = "md" }: Props) {
  const pad = size === "sm" ? "px-[18px] py-[9px] text-sm" : "px-6 py-[13px] text-[15px]";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-xl font-semibold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${pad} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
