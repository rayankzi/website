import { ExperienceList } from "@/components/experience-section";

export const metadata = {
  title: "Work Experience",
};

export default function WorkPage() {
  return (
    <section className="pt-6 pb-20">
      <h1 className="page-heading mb-12">Work Experience</h1>
      <ExperienceList />
    </section>
  );
}
