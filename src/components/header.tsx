import Link from "next/link";

import { ModeToggle } from "@/components/mode-toggle";
import { SectionNav } from "@/components/section-nav";

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between sm:h-24">
      <a
        href="#main"
        className="sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10 focus:not-sr-only focus:bg-background focus:p-3"
      >
        Skip to content
      </a>
      <Link
        href="/"
        aria-label="Rayan Kazi home"
        className="flex h-11 items-center text-section font-bold tracking-[-0.08em]"
      >
        RK<span className="text-ember">.</span>
      </Link>
      <div className="flex items-center gap-4 xs:gap-8">
        <SectionNav />
        <ModeToggle />
      </div>
    </header>
  );
}
