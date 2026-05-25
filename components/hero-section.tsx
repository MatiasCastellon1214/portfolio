import { Terminal, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="font-mono text-xs text-muted-foreground">
            backend_dev && data_scientist
          </span>
        </div>

        <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          <span className="text-balance">Matías Joel</span>
          <br />
          <span className="text-primary">Castellón</span>
        </h1>

        <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>Jujuy, Argentina</span>
        </div>

        <p className="mx-auto mb-10 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Python Developer with a background in backend development, data analysis and
          scientific research. PhD candidate at CONICET
          building scalable systems and data-driven solutions.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center rounded border border-primary bg-primary px-6 py-3 font-mono text-sm text-primary-foreground transition-all hover:bg-primary/90"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded border border-border bg-card px-6 py-3 font-mono text-sm text-foreground transition-all hover:border-primary/50 hover:bg-card/80"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-16 font-mono text-xs text-muted-foreground/60">
          <span className="text-accent">$</span> scroll --down
        </div>
      </div>
    </section>
  );
}
