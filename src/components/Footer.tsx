import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Why HerFit", href: "/#about" },
  { label: "How it works", href: "/#story" },
  { label: "Get started", href: "/#join" },
];

const features = [
  { label: "Instagram", href: "#" },
  { label: "Email: leadinglinguallimited@gamail.com", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-bg text-ink">
      <div className="mx-auto max-w-[1120px] px-6 pb-8 pt-16 md:pb-9 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.25fr_0.8fr_0.8fr] md:gap-8">
          <Link href="#top" aria-label="HerFit home" className="w-fit">
            <Image
              src="/images/logo.png"
              alt="HerFit"
              width={220}
              height={57}
              className="h-auto w-40"
            />
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-col items-start gap-4 text-sm">
            <span className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-mut">Explore</span>
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition-colors hover:text-plum">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-4 text-sm">
            <span className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-mut">Socials</span>
            {features.map((link) => (
              <Link key={link.label} href={link.href} className="transition-colors hover:text-plum">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-mut sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <span>© {new Date().getFullYear()} HerFit. Your health. Your safety. Your growth.</span>
          <span>Made with care for her.</span>
        </div>
      </div>
    </footer>
  );
}
