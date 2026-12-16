"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
];

export function SectionNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-3 text-sm max-[360px]:gap-2 xs:gap-7"
    >
      {pages.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className="flex min-h-11 items-center aria-[current=page]:font-bold"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
