const experiences = [
  {
    role: "SQL Developer / Data Quality",
    company: "Stratesys",
    location: "Madrid, Spain (Project)",
    period: "Dec 2025 - Jan 2026",
    description:
      "Developed SQL views in SAP HANA and SQL Server for the migration and normalization of master data across PeopleSoft, SuccessFactors, and AWS S3.",
    highlights: [
      "Implemented automated SQL validations to ensure data integrity",
      "Migration and normalization of master data across multiple platforms",
    ],
  },
  {
    role: "Backend Developer / Data Scientist",
    company: "OpenLifter.ai",
    location: "Buenos Aires, Argentina",
    period: "Aug 2025 - Apr 2026",
    description:
      "Maintained and optimized Python code in legacy backend services. Generated and analyzed business metrics reports using Google Ad Manager.",
    highlights: [
      "Used AWS services (S3, CloudWatch, Lambda) for process automation",
      "Performed exploratory data analysis with Pandas, Matplotlib, and Seaborn",
      "Designed optimization functions for dynamic advertising business rules",
    ],
  },
  {
    role: "Doctoral Research Scientist",
    company: "CONICET",
    location: "Jujuy, Argentina",
    period: "Apr 2022 - Aug 2025",
    description:
      "Collected, processed, and analyzed environmental and social data using Python and R. Developed algorithms for biological indices and predictive models.",
    highlights: [
      "Developed Python algorithms for biological indices and ML models",
      "Optimized data cleaning pipelines using Pandas, NumPy, and tidyverse",
      "Integrated satellite and field data in QGIS",
    ],
  },
  {
    role: "Junior Backend Developer",
    company: "RentStudio",
    location: "Buenos Aires, Argentina",
    period: "Apr 2024 - Jul 2024",
    description:
      "Implemented RESTful APIs with Java-Spring Boot for a photography equipment rental application as part of Digital House program.",
    highlights: [
      "Used Docker for application deployment",
      "Managed PostgreSQL database and AWS S3 file storage",
      "Developed following Agile/Scrum methodologies",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="border-y border-border bg-card/30 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">04.</span> Experience
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Career Path
        </h2>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.role + exp.company}
              className="relative border-l-2 border-border pl-8 pb-8 last:pb-0"
            >
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
              
              <div className="mb-1 font-mono text-xs text-muted-foreground">
                {exp.period}
              </div>
              <h3 className="mb-1 text-lg font-semibold text-foreground">
                {exp.role}
              </h3>
              <div className="mb-1 font-mono text-sm text-primary">
                {exp.company}
              </div>
              <div className="mb-3 font-mono text-xs text-accent">
                {exp.location}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {exp.description}
              </p>
              <ul className="space-y-2">
                {exp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/60" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
