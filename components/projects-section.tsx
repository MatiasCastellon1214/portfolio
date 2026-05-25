"use client";

import { useState } from "react";
import {
  Github,
  ExternalLink,
  Code,
  Calendar,
  User,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Project {
  title: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  github: string;
  liveUrl?: string;
  image: string;
  details: {
    role: string;
    timeline: string;
    challenges: string;
    outcomes: string;
  };
}

const projects: Project[] = [
  {
    title: "RentStudio",
    shortDescription: "E-commerce web application for photography equipment rental. Designed scalable APIs, booking pipelines and automated storage services.",
    longDescription: "RentStudio is a comprehensive e-commerce platform designed to streamline high-end photography gear renting. It resolves inventory friction, manages rental schedules, and automates invoices. The system employs enterprise transactional boundaries and robust security standards to safeguard high-value assets and user financial records.",
    tags: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS S3"],
    github: "https://github.com/MatiasCastellon1214",
    liveUrl: "https://rentstudio-demo.vercel.app",
    image: "/images/rentstudio.jpg",
    details: {
      role: "Lead Backend Developer",
      timeline: "Jun 2024 - Dec 2024",
      challenges: "Preventing double-booking of expensive camera gear during high-demand dates. I solved this by implementing an optimistic concurrency locking mechanism in PostgreSQL combined with Spring transactions. Additionally, configured AWS S3 securely with pre-signed URLs to fetch digital invoices dynamically.",
      outcomes: "Reduced API response times by 35% through complex query optimization and DB indexing. Handled initial staging loads seamlessly with zero concurrency data anomalies.",
    },
  },
  {
    title: "Environmental Data Pipeline",
    shortDescription: "Data processing pipeline for ecological research at CONICET. Automates indexing and maps predictions using Scikit-Learn.",
    longDescription: "An automated data processing and mathematical modeling pipeline designed for environmental toxicology and biological research at CONICET. The pipeline digests unstructured datasets from different ecosystems, standardizes biological metrics, and feeds predictive machine learning models to forecast water quality deterioration.",
    tags: ["Python", "Pandas", "Scikit-Learn", "QGIS", "R", "Jupyter"],
    github: "https://github.com/MatiasCastellon1214",
    image: "/images/environmental.jpg",
    details: {
      role: "Data Scientist & Researcher",
      timeline: "Mar 2023 - Present",
      challenges: "Ingesting heterogeneous datasets with high percentage of missing coordinates and variables. Built a custom preprocessing module using Geopandas that aligns spatial datums and applied K-Nearest Neighbors imputation to dynamically reconstruct missing biological factors.",
      outcomes: "Transformed a workflow that took research scientists 2 weeks of manual Excel spreadsheets into a 5-minute automated pipeline. Enabled predictive toxicological maps with an R-squared of 0.87.",
    },
  },
  {
    title: "Ad Exchange Analytics",
    shortDescription: "Analytics dashboard digest system using Google Ad Manager logs. Optimizes publisher revenue through historic regression.",
    longDescription: "A high-performance pipeline engineered to parse, process, and visualize millions of granular ad impression records exported from Google Ad Manager. Implemented automated pricing recommendation algorithms based on historical regression models, allowing online publishers to optimize floor-prices dynamically.",
    tags: ["Python", "AWS Lambda", "S3", "Pandas", "Seaborn", "PostgreSQL"],
    github: "https://github.com/MatiasCastellon1214",
    image: "/images/adanalytics.jpg",
    details: {
      role: "Data & Backend Engineer",
      timeline: "Jan 2024 - May 2024",
      challenges: "Processing gigabytes of daily CSV records within serverless runtime constraints (AWS Lambda timeout and memory limits). Optimized parsing routines using chunked streaming in Pandas and saved intermediate datasets in Apache Parquet formats inside AWS S3.",
      outcomes: "Processed over 15 million daily records under $50/month server costs. Unlocked key inventory metrics, leading to an estimated 12% revenue optimization for partner domains.",
    },
  },
  {
    title: "SQL Data Migration Suite",
    shortDescription: "Mission-critical ETL sync procedures between SuccessFactors, SAP HANA, and AWS S3 for enterprise HR master data.",
    longDescription: "A secure and atomic data migration utility designed to synchronize enterprise master data during corporate software transitions. Built elaborate extraction views, stored procedures with strict safety checkpoints, and custom python reconciliation scripts to guarantee perfect synchronization.",
    tags: ["SQL Server", "SAP HANA", "AWS S3", "ETL", "Python"],
    github: "https://github.com/MatiasCastellon1214",
    image: "/images/migration.jpg",
    details: {
      role: "Database Administrator / Engineer",
      timeline: "Aug 2023 - Jan 2024",
      challenges: "Mapping disparate legacy tables into SuccessFactors schemas without interrupting live daily transactions. Designed elaborate staging schemas with strict constraints and automated a dual-verification reconciliation script that validated column-checksums post-migration.",
      outcomes: "Migrated over 500,000 corporate records with absolute data fidelity and zero downtime. Improved query transaction speed by 45% during critical migration intervals through temporary index structures.",
    },
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="px-6 py-24 border-t border-border/30 bg-background/50">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">03.</span> Projects
        </div>
        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-12 gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Featured Projects
          </h2>
          <p className="text-sm text-muted-foreground font-mono">
            // click on a card to view in-depth details
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden flex flex-col rounded border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_12px_24px_-10px_rgba(193,155,108,0.12)] cursor-pointer h-full"
            >
              {/* Retro-Minimalist Image Placeholder Banner */}
              <div className="relative h-48 w-full bg-secondary/40 border-b border-border overflow-hidden flex items-center justify-center group-hover:bg-secondary/50 transition-colors">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#3c4f40_1px,transparent_1px),linear-gradient(to_bottom,#3c4f40_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
                
                <div className="z-10 flex flex-col items-center gap-2 text-center p-4">
                  <div className="rounded-full bg-background/90 p-3 border border-border shadow-xs group-hover:scale-110 transition-transform duration-300">
                    <Code className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/80 mt-1">
                    {project.tags[0]} // STAGE_SANDBOX
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="mb-2.5 text-xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  {project.title}
                </h3>
                <p className="mb-5 flex-grow text-sm leading-relaxed text-muted-foreground/90 line-clamp-3">
                  {project.shortDescription}
                </p>
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground border border-border/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border/20 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()} // Prevent opening dialog on github icon click
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors py-1"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-4 w-4" />
                    <span>repository</span>
                  </a>
                  <span className="font-mono text-xs text-primary/80 group-hover:text-primary transition-colors flex items-center gap-1">
                    read_more <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Rich Project Details Dialog */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl bg-card border border-border text-foreground rounded-lg shadow-2xl p-0 overflow-hidden">
          {selectedProject && (
            <>
              {/* Modal Banner */}
              <div className="relative h-44 w-full bg-secondary/50 border-b border-border flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#3c4f40_1px,transparent_1px),linear-gradient(to_bottom,#3c4f40_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
                <div className="z-10 flex flex-col items-center gap-2">
                  <div className="rounded-full bg-background p-3.5 border border-border shadow-md">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/70">
                    dossier // {selectedProject.title.toLowerCase()}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 max-h-[calc(85vh-11rem)] overflow-y-auto">
                <DialogHeader className="space-y-2">
                  <DialogTitle className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {selectedProject.title}
                  </DialogTitle>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-secondary px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground border border-border/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </DialogHeader>

                {/* Metadata Dashboard */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-border/50 py-4 font-mono text-xs text-muted-foreground">
                  <div className="flex items-center gap-2.5">
                    <User className="h-4 w-4 text-primary shrink-0" />
                    <span>
                      <strong className="text-foreground">Role:</strong> {selectedProject.details.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-primary shrink-0" />
                    <span>
                      <strong className="text-foreground">Timeline:</strong> {selectedProject.details.timeline}
                    </span>
                  </div>
                </div>

                {/* Technical Overview */}
                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary">
                    Project Overview
                  </h4>
                  <DialogDescription className="text-sm leading-relaxed text-muted-foreground/90 font-sans">
                    {selectedProject.longDescription}
                  </DialogDescription>
                </div>

                {/* Challenge and Solution */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>Technical Challenge & Implementation</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground/90 bg-background/40 p-4 border border-border/40 rounded font-sans">
                    {selectedProject.details.challenges}
                  </p>
                </div>

                {/* Outcomes and Metrics */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                    <span>Outcomes & Key Metrics</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground/90 bg-background/40 p-4 border border-border/40 rounded font-sans">
                    {selectedProject.details.outcomes}
                  </p>
                </div>

                {/* Dynamic Footer Actions */}
                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-border/20">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded border border-border bg-card px-4 py-2 font-mono text-xs text-foreground transition-all hover:bg-secondary"
                  >
                    <Github className="h-4 w-4" />
                    <span>code_repository</span>
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded border border-primary bg-primary px-4 py-2 font-mono text-xs text-primary-foreground transition-all hover:bg-primary/90"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>live_demo</span>
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
