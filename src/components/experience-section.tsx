"use client";

import { ChevronDown, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { ResumeBullets } from "@/components/resume-bullets";
import { workExperience } from "@/lib/data";
import { cn, formatYearMonth } from "@/lib/utils";

const initialRoleCount = 4;

export function ExperienceSection() {
  const [showAll, setShowAll] = useState(false);
  const roles = showAll
    ? workExperience
    : workExperience.slice(0, initialRoleCount);

  return (
    <section id="experience" className="section-grid scroll-mt-10">
      <h2 className="section-heading">Experience</h2>
      <div>
        <ul id="roles" className="space-y-8">
          {roles.map(({ company, role, location, start, end, longBullets }) => (
            <li key={`${company}-${start}`}>
              <details className="group">
                <summary className="flex list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col gap-0.5">
                    <span className="font-bold leading-snug tracking-tight group-open:text-ember group-hover:text-ember">
                      {company}
                    </span>
                    <span className="leading-snug">{role}</span>
                    <span className="meta mt-1">
                      <time dateTime={start}>{formatYearMonth(start)}</time>
                      {" to "}
                      {end ? (
                        <time dateTime={end}>{formatYearMonth(end)}</time>
                      ) : (
                        "Present"
                      )}
                      {" · "}
                      {location}
                    </span>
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
                <ResumeBullets bullets={longBullets} className="mt-4" />
              </details>
            </li>
          ))}
        </ul>
        {workExperience.length > initialRoleCount && (
          <button
            type="button"
            className="text-link mt-4"
            aria-controls="roles"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show fewer roles" : "Show earlier roles"}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-4", showAll && "rotate-180")}
            />
          </button>
        )}
      </div>
    </section>
  );
}
