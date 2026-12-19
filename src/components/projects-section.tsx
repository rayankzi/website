import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ResumeBullets } from "@/components/resume-bullets";
import { projects } from "@/lib/data";
import { slugify } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects">
      <div className="flex items-center justify-between gap-4">
        <h2 id="projects" className="section-heading">
          Projects
        </h2>
        <Link href="/projects" className="text-link">
          View projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="project-cards mt-4">
        {projects.map(({ title, description, image, tech }) => (
          <li
            key={title}
            className="entry overflow-clip rounded-lg border border-line"
          >
            <Image
              src={image.url}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              className="aspect-16/10 w-full object-cover object-top"
            />
            <div className="p-5">
              <h3 className="leading-snug tracking-tight">
                <Link
                  href={`/projects#${slugify(title)}`}
                  className="entry-link"
                >
                  {title}
                </Link>
              </h3>
              <p className="entry-description">{description}</p>
              <p className="meta mt-3">{tech.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectList() {
  return (
    <ul className="space-y-16">
      {projects.map((project) => (
        <li
          key={project.title}
          id={slugify(project.title)}
          className="scroll-mt-8"
        >
          <h2 className="section-heading">{project.title}</h2>
          <p className="meta mt-2">
            {[project.dates, project.role, project.location]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p className="mt-3 font-bold">{project.tech.join(" · ")}</p>
          <ResumeBullets bullets={project.bullets} className="mt-4" />
        </li>
      ))}
    </ul>
  );
}
