import { ProjectList } from "@/components/projects-section";

export const metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <section className="pt-6 pb-20">
      <h1 className="page-heading mb-12">Projects</h1>
      <ProjectList />
    </section>
  );
}
