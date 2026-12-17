import { ArrowRight, Minus, Plus } from "lucide-react";
import Link from "next/link";

import { ResumeBullets } from "@/components/resume-bullets";
import { workExperience, type WorkExperience } from "@/lib/data";
import { formatYearMonth } from "@/lib/utils";

function RoleMeta({ start, end, location }: WorkExperience) {
  return (
    <span className="meta mt-1 block">
      <time dateTime={start}>{formatYearMonth(start)}</time>
      {" to "}
      {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : "Present"}
      {" · "}
      {location}
    </span>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-grid scroll-mt-10">
      <h2 className="section-heading">Experience</h2>
      <div>
        <ul className="space-y-8">
          {workExperience.slice(0, 3).map((item) => (
            <li key={`${item.company}-${item.start}`}>
              <details className="group">
                <summary className="flex list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col gap-0.5">
                    <span className="font-bold leading-snug tracking-tight group-open:text-ember group-hover:text-ember">
                      {item.company}
                    </span>
                    <span className="leading-snug">{item.role}</span>
                    <RoleMeta {...item} />
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-muted-foreground group-open:hidden group-hover:text-ember"
                  />
                  <Minus
                    aria-hidden="true"
                    className="mt-0.5 hidden size-5 shrink-0 text-ember group-open:block"
                  />
                </summary>
                <ResumeBullets bullets={item.longBullets} className="mt-4" />
              </details>
            </li>
          ))}
        </ul>
        <Link href="/work" className="text-link mt-4">
          See all roles <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

export function ExperienceList() {
  return (
    <ul className="space-y-16">
      {workExperience.map((item) => (
        <li key={`${item.company}-${item.start}`}>
          <h2 className="section-heading">{item.company}</h2>
          <p className="mt-2">{item.role}</p>
          <RoleMeta {...item} />
          <ResumeBullets bullets={item.longBullets} className="mt-4" />
        </li>
      ))}
    </ul>
  );
}
