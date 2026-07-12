"use client";

import { useState } from "react";
import { GraduationCap, X } from "lucide-react";

const education = [
  {
    degree: "PhD Candidate in Scientific Research",
    institution: "Universidad Nacional de Cordoba",
    field: "Environmental Toxicology",
    period: "Apr 2022 - Present",
    image: "images/admision.pdf",
  },
  {
    degree: "Certified Tech Developer",
    institution: "Digital House + Mercado Libre + Globant",
    field: "Computer Programming",
    period: "Oct 2022 - Jun 2024",
    image: "images/titulo_ctd.jfif",
  },
  {
    degree: "University Programming Analyst",
    institution: "Facultad de Ingenieria - UNJu",
    field: "Computer Programming",
    period: "Mar 2024 - Mar 2027",
    image: "images/UNIVERSITY PROGRAMMER-ANALYST - 2008 CURRICULUM.pdf",
  },
  {
    degree: "Bachelor of Science in Biological Sciences",
    institution: "Universidad Nacional de Jujuy",
    field: "Research",
    period: "Mar 2012 - Mar 2021",
    image: "images/titulo_grado.jfif",
  },
  {
    degree: "Machine Learning from A to Z",
    institution: "Udemy",
    field: "R and Python for Data Science",
    period: "Dec 2024 - Jan 2025",
    image: "images/machine_learning.jpg",
  },
  {
    degree: "Artificial Intelligence and Deep Learning from Sctrach in Python",
    institution: "Udemy",
    field: "Python and Neural Networks",
    period: "May 2026 - Jun 2026",
    image: "images/deep_learning.jpg",
  },
];

function isPdf(path: string) {
  return path.toLowerCase().endsWith(".pdf");
}

export function EducationSection() {
  const [selected, setSelected] = useState<(typeof education)[number] | null>(null);

  return (
    <section id="education" className="px-6 py-24 border-border/30 bg-background/50">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">05.</span> Education
        </div>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground">
          Academic Background
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <button
              key={edu.degree + edu.institution}
              type="button"
              onClick={() => setSelected(edu)}
              className="rounded border border-border bg-card p-6 text-left shadow-sm transition-shadow hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_12px_24px_-10px_rgba(193,155,108,0.12)] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer h-full"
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
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded bg-card p-4 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar"
              className="absolute right-3 top-3 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="mb-1 pr-8 font-semibold text-foreground">{selected.degree}</h3>
            <p className="mb-4 font-mono text-sm text-primary">{selected.institution}</p>

            {isPdf(selected.image) ? (
              <iframe
                src={selected.image}
                title={selected.degree}
                className="h-[70vh] w-full rounded border border-border"
              />
            ) : (
              <img
                src={selected.image}
                alt={selected.degree}
                className="w-full rounded border border-border"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}