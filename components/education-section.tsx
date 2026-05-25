import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "PhD Candidate in Scientific Research",
    institution: "Universidad Nacional de Cordoba",
    field: "Environmental Toxicology",
    period: "Apr 2022 - Present",
  },
  {
    degree: "Certified Tech Developer",
    institution: "Digital House + Mercado Libre + Globant",
    field: "Computer Programming",
    period: "Oct 2022 - Jun 2024",
  },
  {
    degree: "University Programming Analyst",
    institution: "Facultad de Ingenieria - UNJu",
    field: "Computer Programming",
    period: "Mar 2024 - Mar 2027",
  },
  {
    degree: "Bachelor of Science in Biological Sciences",
    institution: "Universidad Nacional de Jujuy",
    field: "Research",
    period: "Mar 2012 - Mar 2021",
  },
  {
    degree: "Machine Learning from A to Z",
    institution: "Udemy",
    field: "R and Python for Data Science",
    period: "Dec 2024 - Jan 2025",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">05.</span> Education
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Academic Background
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <div
              key={edu.degree + edu.institution}
              className="rounded border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-start gap-3">
                <div className="rounded bg-secondary p-2">
                  <GraduationCap className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                  <p className="font-mono text-sm text-primary">{edu.institution}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{edu.field}</span>
                <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
