import { Database, Server, BarChart3, FlaskConical } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">01.</span> About
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Who I Am
        </h2>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="leading-relaxed text-muted-foreground">
              I hold a degree in Biological Sciences and I&apos;m currently a PhD
              candidate at the National University of Cordoba. During my time as
              a doctoral researcher at CONICET, I worked with Python and R for
              statistical analysis, environmental modeling, machine learning, and
              processing biological, physicochemical, and social data.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              My transition into software development started while completing
              the Certified Tech Developer program (Digital House + Globant +
              Mercado Libre), where I developed skills in backend development,
              databases, testing, infrastructure, and agile methodologies.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              I&apos;m especially interested in backend systems, machine learning
              applications, cloud technologies, and data-intensive solutions that
              solve real-world problems.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded bg-secondary p-2">
                  <Server className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-mono text-sm font-medium text-foreground">
                  Backend Development
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Building RESTful APIs with FastAPI and Spring Boot, maintaining
                Python backend services, and implementing cloud solutions with AWS.
              </p>
            </div>

            <div className="rounded border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded bg-secondary p-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-mono text-sm font-medium text-foreground">
                  Data Analysis
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Exploratory data analysis, business metrics reporting, and
                visualization using Pandas, Matplotlib, Seaborn, and PowerBI.
              </p>
            </div>

            <div className="rounded border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded bg-secondary p-2">
                  <FlaskConical className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-mono text-sm font-medium text-foreground">
                  Scientific Research
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Environmental toxicology research, biological indices computation,
                predictive models with machine learning, and GIS data integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
