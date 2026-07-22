const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "R", "SQL"],
  },
  {
    title: "Backend & Frameworks",
    skills: ["FastAPI", "Spring Boot", "REST APIs"],
  },
  {
    title: "Data & ML",
    skills: ["Pandas", "NumPy", "Matplotlib", "Tensorflow", "Keras", "Scikit-Learn", "Power BI", "Statistics"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS S3", "AWS Lambda", "CloudWatch", "Docker", "Terraform", "Ansible"],
  },
  {
    title: "Tools & Methods",
    skills: ["Git", "GitHub", "QGIS", "PowerBI", "Agile/Scrum", "Cursor", "Copilot"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-border bg-card/30 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">02.</span> Skills
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Technical Expertise
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-4">
              <h3 className="font-mono text-sm font-medium text-primary">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
