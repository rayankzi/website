import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { LocalTime } from "@/components/local-time";
import { personalInfo, socialLinks } from "@/lib/data";

const contacts = [
  ...socialLinks,
  { label: "Resume", href: personalInfo.resumeUrl },
];

export function IntroSection() {
  const { name, location, availability } = personalInfo;
  const fullName = `${name.first} ${name.last}`;

  return (
    <section aria-labelledby="name">
      <div
        className="landscape aspect-[25/6] min-h-28 w-full rounded-lg"
        aria-hidden="true"
      />
      <div className="section-grid mt-6 md:mt-10">
        <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
          <Image
            src="/images/profile.png"
            alt={fullName}
            width={256}
            height={288}
            preload
            className="w-16 rounded-md md:w-32"
          />
          <div className="meta">
            <p className="mb-1 flex items-center gap-2 md:hidden">
              {availability.isAvailable && (
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-available"
                />
              )}
              {availability.status}
            </p>
            <div className="flex gap-2 md:flex-col md:gap-0">
              <span>{location}</span>
              <LocalTime />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h1 id="name" className="page-heading">
              {fullName}
            </h1>
            <span className="meta hidden items-center gap-2 md:flex">
              {availability.isAvailable && (
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-available"
                />
              )}
              {availability.status}
            </span>
          </div>
          <div className="mt-5 space-y-3">
            <p>
              I’m a second-year computer science student at{" "}
              <a
                href="https://www.asu.edu"
                target="_blank"
                rel="noreferrer"
                className="text-ember hover:underline underline-offset-4"
              >
                Arizona State University
              </a>
              , where I research how AI can help students learn.
            </p>
            <p>
              Outside of research, I love building software, tutoring math, and
              watching anime.
            </p>
          </div>
          <ul className="mt-3 flex flex-wrap justify-between gap-x-2 xs:justify-start xs:gap-x-6">
            {contacts.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-link"
                >
                  {label}
                  <ArrowUpRight
                    className="size-4 max-[360px]:hidden"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
