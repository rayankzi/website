import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ResumeBullets } from "@/components/resume-bullets";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-grid scroll-mt-10">
      <h2 className="section-heading">Projects</h2>
      <div>
        <ProjectList compact />
        <Link href="/projects" className="text-link mt-4">
          View projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

export function ProjectList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? "space-y-8" : "space-y-16"}>
      {projects.map((project) => {
        const id = project.title.toLowerCase().replaceAll(" ", "-");
        return (
          <li key={id} id={id} className="scroll-mt-8">
            {compact ? (
              <a
                href={`/projects#${id}`}
                className="group block"
                aria-label={`View ${project.title}`}
              >
                <h3 className="flex justify-between gap-3 leading-snug tracking-tight">
                  {project.title}
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-muted-foreground group-hover:text-ember"
                  />
                </h3>
                <p className="entry-description text-foreground">
                  {project.description}
                </p>
                <p className="meta mt-1">{project.dates}</p>
              </a>
            ) : (
              <>
                <h2 className="section-heading">{project.title}</h2>
                <p className="meta mt-2">
                  {[project.dates, project.role, project.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="mt-3 font-bold">{project.tech.join(" · ")}</p>
                <ResumeBullets bullets={project.bullets} className="mt-4" />
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
