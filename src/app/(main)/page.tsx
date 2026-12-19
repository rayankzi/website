import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { IntroSection } from "@/components/intro-section";
import { ProjectsSection } from "@/components/projects-section";

export const metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <div className="flex flex-col gap-14 pb-20 md:gap-16">
      <IntroSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
    </div>
  );
}
