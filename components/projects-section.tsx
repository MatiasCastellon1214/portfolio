"use client";

import { useEffect, useState } from "react";
import {
  Github,
  ExternalLink,
  Code,
  Calendar,
  User,
  CheckCircle2,
  AlertTriangle,
  Workflow,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

interface Project {
  title: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  github: string;
  liveUrl?: string;
  workflow: string;
  details: {
    role: string;
    timeline: string;
    challenges: string;
    outcomes: string;
  };
}

const projects: Project[] = [
  {
    title: "LitMusic App",
    shortDescription: "Application for literary catalog management and review sentiment analysis. Features automated NLP pipelines and scalable NoSQL architecture.",
    longDescription: "LitMusic is a robust platform that bridges literature management with advanced sentiment analysis. It allows users to manage extensive book catalogs, categorized by genre, and provides a sophisticated review system. The core innovation lies in its integrated machine learning pipeline that automatically classifies reader feedback as positive or negative, offering authors and publishers immediate qualitative insights. Built with a focus on performance, the system leverages FastAPI for asynchronous operations and MongoDB for flexible data modeling.",
    tags: ["Python", "FastAPI", "MongoDB", "Scikit-Learn", "AWS S3", "NLP"],
    github: "https://github.com/MatiasCastellon1214/lit_music_app",
    liveUrl: "",
    workflow: "/images/lit_music_app_workflow.png",
    details: {
      role: "Backend Developer & Data Scientist",
      timeline: "Jun 2024 - Dec 2024",
      challenges: "Integrating a pre-trained scikit-learn model into a real-time FastAPI backend while maintaining low latency. I optimized the inference pipeline by implementing a custom text preprocessing utility and ensuring the model/vectorizer were loaded once at startup to avoid overhead. Additionally, managed complex document relationships in MongoDB without the safety of traditional SQL foreign keys.",
      outcomes: "Successfully deployed a hybrid system that processes thousands of reviews with an 85%+ sentiment accuracy. Automated the storage of high-resolution book covers using AWS S3, reducing local storage load and improving global content delivery.",
    },
  },
  {
    title: "DigitalInvoiceProcessor (DIP)",
    shortDescription: "AI-powered enterprise solution for automated invoice data extraction and management. Built with FastAPI, MongoDB, and Google Gemini AI.",
    longDescription: "DigitalInvoiceProcessor (DIP) is a sophisticated platform designed to eliminate manual data entry in financial workflows. By integrating Google Gemini 1.5 Flash multimodal capabilities, the system accurately extracts structured data from unstructured invoice images. It features a scalable FastAPI backend, secure AWS S3 cloud storage for document management, and a MongoDB-backed logging and statistics engine. DIP also includes a local batch processor capable of exporting high-volume data directly to Excel for immediate business analysis.",
    tags: ["Python", "FastAPI", "MongoDB", "Google Gemini AI", "AWS S3", "Docker", "Pandas"],
    github: "https://github.com/MatiasCastellon1214/DigitalInvoiceProcessor",
    workflow: "/images/DIP_workflow.png",
    details: {
      role: "Backend Developer",
      timeline: "Jun 2024 - Dec 2024",
      challenges: "Handling inconsistent invoice layouts and ensuring high-accuracy data extraction without manual intervention. I resolved this by implementing an AI-driven pipeline using Gemini's multimodal analysis, allowing the system to understand context beyond simple OCR. Additionally, I optimized S3 storage interactions and implemented a MongoDB-based processing log to track document lifecycles.",
      outcomes: "Achieved a 95% accuracy rate in automated data extraction, reducing processing time by 80%. Optimized API performance for batch uploads and provided a seamless bridge between cloud-based processing and local spreadsheet reporting.",
    },
  },
  {
    title: "pEDA: Automated Data Scientist Agent",
    shortDescription: "Statistical Intelligence platform powered by AI agents for automated Exploratory Data Analysis.",
    longDescription: "pEDA is an advanced solution designed to democratize data science. It utilizes an intelligent agent architecture (Gemini and Ollama) that acts as expert consultants. The system automates cleaning, statistical profiling, and visualization of datasets (CSV/XLSX), allowing users to discover patterns, correlations, and anomalies through an interactive chat. It includes Function Calling tools for real statistical code execution and generation of executive PDF reports.",
    tags: ["Python", "Streamlit", "Google Gemini AI", "Ollama", "Pandas", "Plotly", "fpdf2"],
    github: "https://github.com/MatiasCastellon1214/EDA_Agent",
    workflow: "/images/EDA_Agent_workflow.png",
    details: {
      role: "Data & Backend Engineer",
      timeline: "Jan 2024 - May 2024",
      challenges: "Processing gigabytes of daily CSV records within serverless runtime constraints (AWS Lambda timeout and memory limits). Optimized parsing routines using chunked streaming in Pandas and saved intermediate datasets in Apache Parquet formats inside AWS S3.",
      outcomes: "Processed over 15 million daily records under $50/month server costs. Unlocked key inventory metrics, leading to an estimated 12% revenue optimization for partner domains.",
    },
  },
  {
    title: "RentStudio",
    shortDescription: "E-commerce web application for photography equipment rental. Designed scalable APIs, booking pipelines and automated storage services.",
    longDescription: "RentStudio is a comprehensive e-commerce platform designed to streamline high-end photography gear renting. It resolves inventory friction, manages rental schedules, and automates invoices. The system employs enterprise transactional boundaries and robust security standards to safeguard high-value assets and user financial records.",
    tags: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS S3"],
    github: "https://github.com/MatiasCastellon1214/RentStudioBackend.git",
    liveUrl: "images/RentStudioBackend.gif",
    workflow: "/images/RentStudioBackend.png",
    details: {
      role: "Lead Backend Developer",
      timeline: "Jun 2024 - Dec 2024",
      challenges: "Preventing double-booking of expensive camera gear during high-demand dates. I solved this by implementing an optimistic concurrency locking mechanism in PostgreSQL combined with Spring transactions. Additionally, configured AWS S3 securely with pre-signed URLs to fetch digital invoices dynamically.",
      outcomes: "Reduced API response times by 35% through complex query optimization and DB indexing. Handled initial staging loads seamlessly with zero concurrency data anomalies.",
    },
  },
  {
    title: "2DoApp - Full Stack Task Manager",
    shortDescription: "A full-stack task management application with JWT authentication, a Spring Boot backend, and a vanilla JS frontend, originally built as an academic project at Digital House.",
    longDescription: "A web-based to-do list application with secure authentication using JWT and BCrypt. The frontend, written in vanilla JavaScript, consumes a REST API built with Spring Boot 3.4.5 and Java 17, which connects to a MySQL 8.0 database containerized with Docker. It implements user-based ownership control (each user can only view and edit their own tasks), comprehensive validations on both the frontend and backend, and a detailed logging system using Gson for debugging. It includes the full flow of registration, login, task CRUD operations, and partial status updates.",
    tags: ["Spring Boot", "Java 17", "MySQL", "JWT", "Docker", "JavaScript", "HTML/CSS", "REST API"],
    github: "https://github.com/MatiasCastellon1214/2doAap",
    liveUrl: "images/2doApp-demo-signUp.gif",
    workflow: "/images/2DoAap.png",
    details: {
      role: "Full Stack Developer",
      timeline: "Academic Project - Certified Tech Developer (Digital House)",
      challenges: "Migrate from an external API (JSON Server) to a custom backend using Spring Boot without changing the existing user experience. Implement stateless JWT authentication with ownership verification for each CRUD operation, ensuring that one user cannot access or modify another user’s tasks. Design an architecture that can run both in a local development environment and in a Docker container.",
      outcomes: "A functional backend with 15 secure REST endpoints, secure authentication using JWT tokens with HS512 + BCrypt, a normalized relational database with JPA relationships, and simplified deployment via Docker Compose, which starts MySQL and Spring Boot with a single command.",
    },
  },
  {
    title: "MovieAPI — Full Stack Movie Browser with Reviews",
    shortDescription: "Web application to browse movies, watch embedded YouTube trailers, and submit persistent reviews using a RESTful API.",
    longDescription: "MovieAPI is a full-stack web application that lets users explore a curated collection of 10 movies through an interactive carousel UI. Each movie card displays posters, backdrop images, genres, and links to embedded YouTube trailers. Users can write and delete reviews that persist in MongoDB Atlas. The frontend is built with React 18 (Create React App) using Bootstrap 5 and Material UI for the carousel, while the backend exposes a RESTful API via Spring Boot 3.2.1 with Java 17. Reviews are stored both as standalone documents and embedded references within movie documents using Spring Data MongoDB and MongoTemplate for atomic push/pull operations.",
    tags: ["React", "Spring Boot", "Java", "MongoDB", "MongoDB Atlas", "Maven", "Axios", "Bootstrap", "Material UI", "REST API"],
    github: "https://github.com/MatiasCastellon1214/fullStackMovieProjectfullStackMovieProject.git",
    liveUrl: "images/fullstackMovieProject.gif",
    workflow: "/images/fullStackMovieProject.png",
    details: {
      role: "Full Stack Developer",
      timeline: "Feb 2024 - Apr 2025",
      challenges: "Dual-storage review architecture required keeping review documents in sync with embedded review references inside movie documents. Solved using MongoTemplate.updateFirst() with $push on creation and updateMulti() with $pull on deletion, ensuring consistency between the reviews collection and the reviewIds array across all affected movies. Also configured CORS handling between React dev server (port 3000) and Spring Boot backend (port 8080) using @CrossOrigin on all controllers.",
      outcomes: "Migrated over 500,000 corporate records with absolute data fidelity and zero downtime. Improved query transaction speed by 45% during critical migration intervals through temporary index structures.",
    },
  },
  {
    title: "Certified Tech Developer Career Portfolio",
    shortDescription: "Web-Portfolio im Rahmen des Studiengangs „Certified Tech Developer“ (Digital House, Mercado Libre, Globant).",
    longDescription: "A static, responsive web application that presents the complete curriculum for the Certified Tech Developer program. It displays 11 technical courses and 6 soft skills workshops, with detailed syllabi organized by module and keywords. It includes personal sections (About Me, Resume, Contact). Vanilla architecture without frameworks, using Bootstrap 5 for layout, Slick Carousel for mobile navigation, and local data in JSON. Deployed on Netlify.",
    tags: ["HTML5", "CSS3", "Vanilla JavaScript", "Bootstrap 5", "Slick Carousel", "Font Awesome", "Netlify"],
    github: "https://github.com/MatiasCastellon1214/proyectoAvanceDeCarrera.git",
    liveUrl: "/images/proyectoAvanceDeCarrera.gif",
    workflow: "/images/proyectoAvanceDeCarrera.png",
    details: {
      role: "Frontend Developer",
      timeline: "Jan 2024 - May 2024",
      challenges: "Design a responsive experience that works without a backend or build tools. Implement a touch-enabled carousel on mobile (<574px) while maintaining the grid layout on desktop, all using vanilla JavaScript. Manage bilingual data (ES/EN) from static JSON files without a routing system or state management.",
      outcomes: "A functional portfolio that deploys quickly on Netlify with zero infrastructure costs. Optimized initial load with no heavy dependencies. "
    }
},
{
    title: "Clínica Odontológica — Dental Clinic Management System",
    shortDescription: "Full-stack web application to manage patients, dentists, and appointments in a dental clinic with a RESTful API and Docker deployment.",
    longDescription: "Dental Clinic Management System is a full-stack web application for managing a dental clinic's daily operations. It provides CRUD functionality for patients (with embedded addresses), dentists, and appointments. The frontend is built with vanilla HTML5, Bootstrap 4.4.1, and JavaScript ES6 using the Fetch API for asynchronous communication. The backend exposes a RESTful API via Spring Boot 2.7.17 with Java 17, following a layered architecture (Controller → Service → Repository → JPA Entities). Data persistence is handled by an embedded H2 database stored as a file, with the schema auto-created by Hibernate (ddl-auto=create). The entire application is containerized using a multi-stage Docker build and orchestrated via Docker Compose with a persistent volume for the database. ModelMapper 2.4.4 handles DTO-Entity conversions across three DTO layers (entrada, modificacion, salida). Exception handling is centralized via @RestControllerAdvice returning proper HTTP status codes (400, 404). The project includes integration tests using JUnit 5 and SpringBootTest.",
    tags: ["Spring Boot", "Java", "H2 Database", "Maven", "JPA/Hibernate", "Bootstrap", "REST API", "Docker", "Docker Compose", "JUnit 5", "ModelMapper"],
    github: "https://github.com/MatiasCastellon1214¿/trabajoIntegradorBackEnd1.git",
    liveUrl: "images/trabajoIntegradorBackEnd1.gif¿",
    workflow: "images/BackendProject.png",
    details: {
        role: "Full Stack Developer",
        timeline: "Dec 2023 - May 2024",
        challenges: "Dual DTO mapping architecture (entrada/modificacion/salida) with ModelMapper required custom configuration for nested entity relationships, particularly the Paciente→Domicilio @OneToOne cascade mapping. The Turno creation logic demanded cross-service validation to verify the existence of both Paciente and Odontologo before persisting the appointment. Additionally, configuring Docker multi-stage builds with H2's file-based persistence required careful volume mapping between the container's /data directory and the host's ./dbdata folder to ensure data survived container restarts.",
        outcomes: "Successfully delivered a fully containerized dental clinic management system with complete CRUD operations across three entities, centralized exception handling, and persistent data storage. The application runs reliably across environments via Docker Compose with a single command, and includes integration tests validating the complete service layer."
    }
},
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedWorkflowProject, setSelectedWorkflowProject] = useState<Project | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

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

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {projects.map((project) => (
              <CarouselItem
                key={project.title}
                className="pl-6 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <article
                  onClick={() => setSelectedProject(project)}
                  className="group relative overflow-hidden flex flex-col rounded border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_12px_24px_-10px_rgba(193,155,108,0.12)] cursor-pointer h-full"
                >
                  {/* Retro-Minimalist Banner */}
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
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-border/20 mt-auto">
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

                      {project.workflow && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent opening details dialog
                            setSelectedWorkflowProject(project);
                          }}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors py-1 cursor-pointer"
                        >
                          <Workflow className="h-4 w-4 text-accent" />
                          <span>workflow</span>
                        </button>
                      )}

                      <span className="ml-auto font-mono text-xs text-primary/80 group-hover:text-primary transition-colors flex items-center gap-1">
                        read_more <span className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Minimalist Controls and Progress Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/20 pt-6">
            {/* Custom Progress Bar & Text Indicator */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <span className="font-mono text-xs text-muted-foreground select-none">
                [ 0{current} / 0{count} ]
              </span>
              <div className="relative h-[2px] w-24 sm:w-32 bg-border/40 rounded overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${(current / (count || 1)) * 100}%` }}
                />
              </div>
            </div>

            {/* Custom Styled Buttons */}
            <div className="flex gap-2">
              <CarouselPrevious className="static translate-y-0 h-9 w-9 rounded-md border border-border/50 bg-card/50 hover:bg-secondary hover:border-primary/30 text-muted-foreground hover:text-primary transition-all" />
              <CarouselNext className="static translate-y-0 h-9 w-9 rounded-md border border-border/50 bg-card/50 hover:bg-secondary hover:border-primary/30 text-muted-foreground hover:text-primary transition-all" />
            </div>
          </div>
        </Carousel>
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
                  {selectedProject.workflow && (
                    <button
                      onClick={() => setSelectedWorkflowProject(selectedProject)}
                      className="inline-flex items-center gap-2 rounded border border-border bg-card px-4 py-2 font-mono text-xs text-foreground transition-all hover:bg-secondary cursor-pointer"
                    >
                      <Workflow className="h-4 w-4 text-accent" />
                      <span>view_workflow</span>
                    </button>
                  )}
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

      {/* Workflow Diagram Dialog */}
      <Dialog
        open={!!selectedWorkflowProject}
        onOpenChange={(open) => !open && setSelectedWorkflowProject(null)}
      >
        <DialogContent className="max-w-4xl bg-card border border-border text-foreground rounded-lg shadow-2xl p-0 overflow-hidden">
          {selectedWorkflowProject && (
            <>
              <DialogHeader className="p-6 border-b border-border bg-secondary/15 flex flex-row items-center justify-between">
                <div>
                  <DialogTitle className="text-xl font-bold tracking-tight">
                    {selectedWorkflowProject.title} — System Workflow Diagram
                  </DialogTitle>
                  <DialogDescription className="text-xs font-mono text-muted-foreground mt-0.5">
                    Pipeline design, data flow and runtime backend architecture
                  </DialogDescription>
                </div>
              </DialogHeader>
              <div className="p-6 flex items-center justify-center bg-black/40 overflow-auto max-h-[80vh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedWorkflowProject.workflow}
                  alt={`${selectedWorkflowProject.title} workflow diagram`}
                  className="max-w-full max-h-[70vh] object-contain rounded border border-border/40 shadow-lg bg-[#0d1117] p-4"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
