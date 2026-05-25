export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="font-mono text-xs text-muted-foreground">
            <span className="text-primary/60">&copy;</span> {currentYear} Matias Castellon
          </div>
          <div className="font-mono text-xs text-muted-foreground/60">
            <span className="text-accent/60">$</span> echo &quot;Gracias por visitar&quot;
          </div>
        </div>
      </div>
    </footer>
  );
}
