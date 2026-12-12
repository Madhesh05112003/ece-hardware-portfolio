# Madheshwaran A.K. — Electronics & EV Hardware Engineering Portfolio

A high-precision, dark-mode engineering portfolio built for **Madheshwaran A.K.** (B.E. Electronics and Communication Engineering, 2025 — Chennai, India), showcasing hands-on work across **Electric Vehicle (EV) Powertrain Systems, BLDC Motor Technology, Lithium-Ion Battery Management Systems (BMS), Embedded Hardware, Testing & Validation, and Solar PV / BESS Engineering**.

### Target Engineering Roles
- Hardware Engineer & Electronics Design Engineer
- EV R&D Engineer & Power Electronics Engineer
- Testing & Validation Engineer
- Embedded Systems Engineer & Battery Systems Engineer

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | **React 19** + **TypeScript 5** |
| Build Tool | **Vite 6** |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) — Obsidian/Charcoal dark hardware theme |
| Motion | **Framer Motion** (subtle hardware-inspired transitions, respects `prefers-reduced-motion`) |
| Icons & Visuals | **Lucide React** + bespoke interactive SVG engineering telemetry & architecture schematics |
| Typography | **Space Grotesk** (Display), **Inter** (UI/Body), **JetBrains Mono** (Technical specs & telemetry) |

---

## Project Structure

```text
.
├── index.html                          # SEO, OpenGraph, Google Fonts, inline SVG circuit favicon
├── public/
│   ├── Madheshwaran_AK_Resume.pdf      # Downloadable CV / Resume PDF
│   └── images/
│       ├── profile-suit.jpg            # Primary executive portrait
│       ├── profile-alt.jpg             # Secondary portrait
│       └── projects/                   # Project visual renders (project-01 through project-07)
└── src/
    ├── index.css                       # Theme tokens, engineering grid/PCB utilities, scrollbar & focus styles
    ├── types/
    │   └── portfolio.ts                # Shared TypeScript interfaces for all content modules
    ├── data/                           # Centralized, editable content layer (no JSX edits required)
    │   ├── profile.ts                  # Identity, bio, contact links, target roles, hero metrics
    │   ├── skills.ts                   # 5 categorized technical skill domains
    │   ├── projects.ts                 # Filter categories + all project entries & technical specs
    │   ├── experience.ts               # Verified professional engineering roles
    │   ├── credentials.ts              # Education, achievements, certifications & training
    │   └── index.ts                    # Barrel exports
    └── components/
        ├── common/                     # Shared UI primitives (SectionHeader)
        ├── layout/                     # Sticky Navbar & Footer
        ├── visuals/                    # CircuitBackdrop, HeroTelemetryVisual, TriBridArchitectureDiagram
        └── sections/                   # Hero, About, Skills, Projects, Experience, Achievements, Education, Resume, Contact
```

---

## Easy Content Updates Guide

All personal information, projects, skills, and credentials are decoupled from UI components inside `src/data/`.

### 1. Add a New Project (`src/data/projects.ts`)
1. Drop your 16:9 project image into `public/images/projects/` (e.g., `project-08-can-logger.jpg`).
2. Open `src/data/projects.ts` and append a new object to the `projects` array using this template:

```ts
{
  number: '08',
  id: 'can-bus-telemetry-logger',
  slug: 'can-bus-telemetry-logger',
  title: 'EV CAN Bus Telemetry Logger',
  subtitle: 'Real-Time STM32 + CAN Transceiver Diagnostics Module',
  // Allowed values: 'EV & Powertrain' | 'Battery & BMS' | 'Embedded & IoT' | 'Renewable Energy'
  category: 'Embedded & IoT',
  tags: ['STM32', 'CAN Bus', 'Embedded C', 'Diagnostics'],
  date: 'May 2026',
  status: 'Prototype Tested',
  featured: false,
  image: '/images/projects/project-08-can-logger.jpg',
  imageAlt: 'STM32 CAN bus telemetry logger hardware assembly',
  liveUrl: 'https://your-demo-link.example', // optional
  repoUrl: 'https://github.com/madhesh05112003/your-repo', // optional
  summary: 'Concise 1–2 sentence technical overview shown on the project card.',
  overview: 'Detailed engineering background shown inside the specification modal.',
  workingPrinciple: 'Explanation of hardware/firmware signal and power flow.',
  components: [
    'STM32F4 Microcontroller',
    'SN65HVD230 CAN Transceiver',
    'MicroSD Logging Module',
  ],
  contributions: [
    'Designed schematic and validated CAN frame decoding at 500 kbps.',
    'Authored Embedded C firmware for fault-code capture and CSV logging.',
  ],
  technicalSpecs: [
    { label: 'MCU', value: 'STM32 ARM Cortex-M' },
    { label: 'Protocol', value: 'CAN 2.0B (500 kbps)' },
  ],
}
```

### 2. Replace the Resume / CV PDF
Replace `public/Madheshwaran_AK_Resume.pdf` with your updated PDF using the **exact same filename**. All download and preview buttons across the Navbar, Hero, and Resume sections will immediately serve the new file.

### 3. Update Contact Links, Email, GitHub, or Bio (`src/data/profile.ts`)
Edit `profile.links` in `src/data/profile.ts` to change `email`, `phone`, `linkedin`, `github`, or `tribridPortfolio`. Update `headline`, `careerObjective`, `aboutSummary`, or `targetRoles` in the same file.

### 4. Update Experience, Skills, or Credentials
- **Experience**: Edit `experiences` in `src/data/experience.ts`.
- **Skills**: Edit `skillCategories` in `src/data/skills.ts`.
- **Education, Achievements & Certifications**: Edit `education`, `achievements`, and `certifications` in `src/data/credentials.ts`.

---

## Local Development

### Prerequisites
- **Node.js** v20+ (tested on Node v24) and **npm** v10+

### Commands
```bash
# Install dependencies
npm install

# Start local development server (HMR)
npm run dev

# Run strict TypeScript typechecking
npm run typecheck

# Build optimized production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

> **Windows PowerShell Note:** If PowerShell blocks `npm.ps1` due to script execution policy (`UnauthorizedAccess`), run commands with `.cmd` instead:
> ```powershell
> npm.cmd install
> npm.cmd run dev
> npm.cmd run build
> npx.cmd tsc --noEmit
> ```

---

## Publishing to a Private GitHub Repository

1. Create a new **Private** repository on GitHub (do **not** initialize it with a README or `.gitignore`, since both already exist locally).
2. Run the following commands from the project root:

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit: Madheshwaran A.K. ECE & EV Hardware Engineering Portfolio"
git remote add origin https://github.com/madhesh05112003/<your-private-repo-name>.git
git push -u origin main
```

3. For subsequent content updates (such as adding a project or replacing your resume PDF):

```bash
git status
git add .
git commit -m "Update portfolio content"
git push
```

---

*Madheshwaran A.K. | Electronics & Hardware Engineer — Designed and developed with passion for engineering innovation.*
