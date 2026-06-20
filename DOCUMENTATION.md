# 🏗️ Full-Stack Developer Portfolio - System Documentation
Welcome to the operational archives for the Vansh Yadav Developer Portfolio. This system is engineered using the Next.js 16/15 App Router framework, styled with Tailwind CSS, and typed strictly using TypeScript.

---

## 📂 PROJECT STRUCTURE DIRECTORIES

```
src/
├── app/                             # Next.js App Router
│   ├── api/                         # Subspace Routing API Routes
│   │   ├── contact/
│   │   │   └── route.ts             # Form validation parsing schemas (Zod)
│   │   └── subscribe/
│   │       └── route.ts             # Newsletter subscription logs
│   ├── blog/
│   │   ├── page.tsx                 # Technical post listing grid
│   │   └── [slug]/
│   │       └── page.tsx             # Dynamic blog post parsing layout
│   ├── projects/
│   │   ├── page.tsx                 # Searchable projects filter panel
│   │   └── [slug]/
│   │       └── page.tsx             # Detail dashboard views
│   ├── layout.tsx                   # Master app wrapper
│   └── page.tsx                     # Landing Page (/)
│
├── components/                      # UI Modules
│   ├── forms/
│   │   └── ContactForm.tsx          # Zod-validated messaging console
│   ├── home/
│   │   ├── Hero.tsx                 # Home banner with console visual
│   │   ├── FeaturedProjects.tsx     # Top projects display
│   │   ├── Skills.tsx               # Categorized skills matrix
│   │   └── Experience.tsx           # Work & academic timelines
│   └── layout/
│       ├── Header.tsx               # Floating active navbar
│       └── Footer.tsx               # Copyrights and coordinate labels
│
├── data/                            # Static Telemetry Datasets
│   ├── skills.ts                    # Skills array
│   ├── projects.ts                  # Projects metadata
│   ├── experience.ts                # Career milestones
│   ├── education.ts                 # Educational coordinates
│   ├── social.ts                    # Social redirects list
│   └── blog.ts                      # Blog text contents
│
├── hooks/                           # Custom React Hooks
│   └── useScrollReveal.ts           # Intersection observer reveals
│
├── lib/                             # Utility & Integrations
│   ├── constants.ts                 # Shared configuration limits
│   ├── types.ts                     # TypeScript schemas
│   └── utils.ts                     # ClassName joining helpers
│
└── styles/                          # Stylesheets
    ├── globals.css                  # Tailwinds directives and overrides
    ├── variables.css                # CSS custom tokens
    └── animations.css               # keyframes properties
```

---

## 🛠️ API DATA CONTRACTS

### 1. Contact Submissions
*   **Path**: `POST /api/contact`
*   **Payload Schema**:
    ```json
    {
      "name": "string (min 2 chars)",
      "email": "string (valid email)",
      "subject": "string (min 3 chars)",
      "message": "string (min 10 chars)"
    }
    ```
*   **Response**:
    ```json
    {
      "success": true,
      "message": "Message processed successfully. Link established.",
      "timestamp": "ISO-8601"
    }
    ```

---

## ⚙️ CONFIGURATION RECORDS

### Tailwind CSS Setup (`tailwind.config.ts`)
Controls style properties, registering deep dark color tones and custom CSS animations (`glow`, `fade-in`, `slide-up`). Maps directories `./src/app/` and `./src/components/` for styling processes.

### PostCSS Compiler Setup (`postcss.config.mjs`)
Invokes `tailwindcss` and `autoprefixer` compilers during build processing.

---

## 🚀 VERIFICATION COMMANDS

Ensure your system node packages are operational and build compiles cleanly:

```bash
# Start development environment
npm run dev

# Compile production bundles
npm run build

# Run TypeScript compilation checks
npx tsc --noEmit
```
