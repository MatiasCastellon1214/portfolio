import { Mail, Github, Linkedin, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">06.</span> Contact
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Get in Touch
        </h2>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="leading-relaxed text-muted-foreground">
              I&apos;m always interested in hearing about new opportunities,
              challenging projects, or just having a conversation about
              technology, data science, and research.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Whether you have a question or just want to say hello, feel free
              to reach out. Native Spanish speaker with conversational English (B2).
            </p>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="mailto:mirtybmx@gmail.com"
                className="inline-flex items-center justify-center rounded border border-border bg-card p-3 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/MatiasCastellon1214"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded border border-border bg-card p-3 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/matias-castellon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded border border-border bg-card p-3 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-xs text-muted-foreground"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full rounded border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs text-muted-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full resize-none rounded border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded border border-primary bg-primary px-6 py-3 font-mono text-sm text-primary-foreground transition-all hover:bg-primary/90"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
