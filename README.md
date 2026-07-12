# Minimalist Developer & Data Scientist Portfolio

A premium, highly polished, and responsive minimalist portfolio website tailored for **Matías Joel Castellón** — PhD Candidate at CONICET, Python Developer, and Data Scientist. 

This portfolio blends a warm, academic-inspired **Vintage Forest & Cream** aesthetic with interactive React features, such as deep-dive project cards that open detailed tech dossier modals.

---

## 🎨 Visual Identity & Theme

The project features a carefully curated retro-minimalist color system mapped directly to Tailwind CSS v4 variables:

*   **Background (Vintage Forest):** `#212C22` / `rgb(33, 44, 34)` — A deep, desaturated dark sage/forest green that acts as a calming, academic canvas.
*   **Foreground (Retro Cream):** `#E8E3D5` / `rgb(232, 227, 213)` — A warm, off-white cream tone that ensures excellent legibility and eliminates screen glare.
*   **Primary Accent (Gold/Twine):** `#C19B6C` / `rgb(193, 155, 108)` — A warm golden tan used for primary buttons, highlighted text, and subtle hover borders.
*   **Secondary Accent (Light Sage):** `#A1B5A1` / `rgb(161, 181, 161)` — A lighter desaturated sage green for secondary headers, icons, and indicator dots.
*   **Elevation Cards:** `#2A382C` / `rgb(42, 56, 44)` — A slightly elevated green to structure blocks, cards, and navigation headers.

---

## 🚀 Key Features

1.  **Technical Dossier Modals:** Clicking on any project card opens a comprehensive dossier modal using Shadcn/Radix primitives, allowing visitors to inspect details like:
    *   **Role & Timeline:** Specific contributions and project durations.
    *   **The Technical Challenge:** Concrete technical hurdles faced during development and how they were solved.
    *   **Outcomes & Metrics:** Solid, quantifiable achievements and optimization numbers (perfect for Data Science and Backend roles).
2.  **Visual Flowcharts & Workflows:** Project cards and modals feature workflow diagrams or GIF demonstrations that open in dedicated large-scale overlays.
3.  **Modern Component Architecture:** Built using Next.js App Router, React 19, and Tailwind CSS v4.
4.  **Optimized UX:** Event bubbling isolation prevents navigation triggers (like clicking "GitHub repository") from opening details modals unexpectedly.

---

## 🛠️ Tech Stack

*   **Framework:** [Next.js 15+ (App Router)](https://nextjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styles:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Component Primitives:** [Shadcn UI](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/)
*   **Package Manager:** [pnpm](https://pnpm.io/)

---

## 💻 Local Development

Follow these steps to run the portfolio locally on your system:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18.x or higher recommended).

### 2. Install Dependencies
This project uses `pnpm`. If you don't have it installed globally, you can run the install command using `npx`:
```bash
npx pnpm install
```

> [!NOTE]
> During installation, `pnpm` will ask for approval to build the `sharp` package (which Next.js uses for secure, high-speed image optimization). If prompted, run:
> ```bash
> npx pnpm approve-builds
> ```
> And type `y` to authorize the compilation script.

### 3. Spin up the Dev Server
Launch the local server using Turbopack:
```bash
npx pnpm dev
```
Open your browser and navigate to: **[http://localhost:3000](http://localhost:3000)**. Any edits you make to the components will hot-reload automatically!

---

## 📂 Project Structure

```text
├── app/
│   ├── globals.css      # Core CSS, tailwind theme variables & color tokens
│   ├── layout.tsx       # Root layout containing HTML metadata & viewport defaults
│   └── page.tsx         # Page assembly composing all modular sections
├── components/
│   ├── ui/              # Atomized Radix/Shadcn primitives (Dialog, Badge, etc.)
│   ├── about-section.tsx
│   ├── contact-section.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   ├── hero-section.tsx
│   ├── projects-section.tsx  # Dynamic grid of projects & modal controller
│   └── skills-section.tsx
└── public/
    └── images/          # Store project preview screenshots here
```

---

## ✍️ How to Add or Edit Projects

Adding new work is extremely easy. The project list is driven by a structured JavaScript array in `components/projects-section.tsx`.

1.  Open the file: `components/projects-section.tsx`
2.  Find the `projects` array at the top.
3.  Add a new project object using this format:

```typescript
{
  title: "My Amazing Project",
  shortDescription: "A concise 2-line summary to be displayed on the card grid.",
  longDescription: "A deeper, multi-sentence overview explaining the project scope, architecture, and goals to be displayed inside the modal.",
  tags: ["Python", "Docker", "PostgreSQL"],
  github: "https://github.com/MatiasCastellon1214/your-repo",
  liveUrl: "https://your-demo-link.com", // Optional, delete this line if not needed
  workflow: "/images/your-project-workflow.png", // Drop the diagram/gif inside /public/images/
  details: {
    role: "Backend Engineer",
    timeline: "Jan 2025 - Present",
    challenges: "Describe a specific hard technical challenge (concurrency, data size, APIs, imports) and how you overcame it.",
    outcomes: "Mention specific statistics or achievements (e.g., 'Sped up query response times by 40%', 'Processed 1M rows in under a minute')."
  }
}
```

4. Save the file. The new project card will instantly render on your webpage!

---

## 🗺️ Future Roadmap

*   [ ] Add system architecture diagrams or flow gifs to the `/public/images/` directory and map them to `workflow` paths in `projects-section.tsx`.
*   [ ] Integrate an automated contact form endpoint (e.g., Formspree or a serverless function).
*   [ ] Sync research papers or scientific output links inside the `Education` or `Experience` sections.
