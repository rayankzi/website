import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { formatBullet, ResumeBullets } from "@/components/resume-bullets";
import { Timeline, TimelineItem } from "@/components/timeline";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { education, workExperience, type WorkExperience } from "@/lib/data";
import { formatYearMonth, slugify } from "@/lib/utils";

function RoleDates({ start, end }: WorkExperience) {
  return (
    <>
      <time dateTime={start}>{formatYearMonth(start)}</time>
      {" to "}
      {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : "Present"}
    </>
  );
}

function WorkTimeline() {
  return (
    <>
      <Timeline>
        {workExperience
          .filter((item) => !item.end)
          .map((item) => (
            <TimelineItem
              key={item.company}
              logo={item.logo}
              title={
                <Link href={`/work#${slugify(item.company)}`}>
                  {item.company}
                </Link>
              }
              subtitle={item.role}
              date={<RoleDates {...item} />}
            >
              {item.summary && <p>{formatBullet(item.summary)}</p>}
            </TimelineItem>
          ))}
      </Timeline>
      <Link href="/work" className="text-link mt-2">
        See all roles <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </>
  );
}

function EducationTimeline() {
  return (
    <Timeline>
      {education.map((item) => (
        <TimelineItem
          key={item.university}
          logo={item.logo}
          title={item.university}
          subtitle={item.degree}
          date={item.year}
        >
          <p>{item.highlighted.description}</p>
          <p className="meta">
            Taken Coursework: {item.coursework.join(", ")}
          </p>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

const tabs = [
  { value: "work", label: "Work", Panel: WorkTimeline },
  { value: "education", label: "Education", Panel: EducationTimeline },
];

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience" className="scroll-mt-10">
      <h2 id="experience" className="sr-only">
        Work and education
      </h2>
      <Tabs defaultValue="work">
        <TabsList className="grid h-auto w-full grid-cols-2 bg-line p-1">
          {tabs.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="min-h-10 border-0 font-bold text-muted-foreground shadow-none transition-none focus-visible:outline-2 focus-visible:outline-ember data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map(({ value, Panel }) => (
          <TabsContent key={value} value={value}>
            <Panel />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

export function ExperienceList() {
  return (
    <ul className="space-y-16">
      {workExperience.map((item) => (
        <li
          key={item.company}
          id={slugify(item.company)}
          className="scroll-mt-8"
        >
          <h2 className="section-heading">{item.company}</h2>
          <p className="mt-2">{item.role}</p>
          <p className="meta mt-1">
            <RoleDates {...item} /> · {item.location}
          </p>
          <ResumeBullets bullets={item.longBullets} className="mt-4" />
        </li>
      ))}
    </ul>
  );
}
