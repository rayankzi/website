import Image from "next/image";
import type { ReactNode } from "react";

export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ul className="rounded-lg border border-line p-5 sm:p-6">{children}</ul>
  );
}

export function TimelineItem({
  logo,
  title,
  subtitle,
  date,
  children,
}: {
  logo?: string;
  title: ReactNode;
  subtitle: string;
  date: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li className="group flex gap-4 sm:gap-5">
      <div className="flex flex-col items-center">
        <span className="grid size-12 place-items-center rounded-full border border-line bg-white">
          {logo && (
            <Image
              src={logo}
              alt=""
              width={264}
              height={112}
              unoptimized
              className="w-8"
            />
          )}
        </span>
        {/* Rail to the next logo */}
        <span
          aria-hidden="true"
          className="w-px flex-1 bg-line group-last:hidden"
        />
      </div>
      <div className="min-w-0 flex-1 pb-9 group-last:pb-0">
        <h3 className="leading-snug tracking-tight">{title}</h3>
        <div className="entry-description flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="text-muted-foreground">{subtitle}</p>
          <p className="meta">{date}</p>
        </div>
        {children && <div className="mt-2 space-y-1">{children}</div>}
      </div>
    </li>
  );
}
