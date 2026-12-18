import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { navLinks } from "@/data/content";

export default function Navbar() {
  return (
    <nav className="sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line bg-navbg backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <Link href="#top" aria-label="HerFit home">
          <Image src="/images/logo.png" alt="HerFit" width={220} height={57} className="w-40 md:w-[220px]" />
        </Link>
        <div className="hidden gap-7 text-sm font-medium text-mut md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <Button href="#join" size="sm">Get started</Button>
      </div>
    </nav>
  );
}
