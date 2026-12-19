import { education } from "@/lib/data";

export function EducationSection() {
  return (
    <section id="education" className="section-grid scroll-mt-10">
      <h2 className="section-heading">Education</h2>
      <div className="space-y-8">
        {education.map((item) => (
          <div key={item.university}>
            <h3 className="leading-snug tracking-tight">{item.university}</h3>
            <p className="entry-description">{item.degree}</p>
            <p className="meta mt-1">
              {item.highlighted.description} · {item.year}
            </p>
            <div className="mt-4 space-y-2">
              {item.description.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
