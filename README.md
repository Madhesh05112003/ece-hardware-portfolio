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
│   ├── videos/                         # Real prototype demos (resq-net-demo.mp4, tribrid-demo.mp4)
│   └── images/
│       ├── profile-suit.jpg            # Primary executive portrait
│       ├── profile-alt.jpg             # Secondary portrait
│       ├── tribrid/                    # Real Solar Tri-Brid build, campus & award photos
│       ├── uav/                        # Real F450 UAV hover flight & top-down assembly photos
│       └── projects/                   # Engineering renders for projects 02–07
└── src/
    ├── index.css                       # Theme tokens, engineering grid/PCB utilities, scrollbar & focus styles
    ├── types/
    │   └── portfolio.ts                # Shared TypeScript interfaces for all content modules
    ├── data/                           # Centralized, editable content layer (no JSX edits required)
    │   ├── profile.ts                  # Identity, bio, contact links, target roles, hero metrics
    │   ├── skills.ts                   # 5 categorized technical skill domains
    │   ├── projects.ts                 # Filter categories + all 9 project entries & technical specs
    │   ├── resqNet.ts                  # Dedicated ResQ-Net (AegisMesh) engineering specification data
    │   ├── uavDrone.ts                 # Dedicated F450 UAV Drone BOM, workflow & gallery data
    │   ├── experience.ts               # Verified professional engineering roles
    │   ├── credentials.ts              # Education, achievements, certifications & training
    │   └── index.ts                    # Barrel exports
    ├── pages/
    │   ├── ResQNetPage.tsx             # Dedicated page (#/projects/resq-net) with specs, dual-core architecture & lightbox gallery
    │   └── UavDronePage.tsx            # Dedicated page (#/projects/uav-drone) with 9-row BOM, diagram & honest status tracker
    └── components/
        ├── common/                     # Shared UI primitives (SectionHeader)
        ├── layout/                     # Sticky Navbar (route-aware) & Footer
        ├── visuals/                    # CircuitBackdrop, HeroTelemetryVisual, TriBrid/ResQNet/UAV diagrams & TechnicalPlaceholderCard
        └── sections/                   # Hero, About, Skills, Projects, Experience, Achievements, Education, Resume, Contact
```

---

## Easy Content Updates Guide

All personal information, projects, skills, and credentials are decoupled from UI components inside `src/data/`.

### 1. Add a New Project (`src/data/projects.ts`)
1. Drop your 16:9 project image into `public/images/projects/` (e.g., `project-10-can-logger.jpg`).
2. Open `src/data/projects.ts` and append a new object to the `projects` array using this template:

```ts
{
  number: '10',
  id: 'can-bus-telemetry-logger',
  slug: 'can-bus-telemetry-logger',
  title: 'EV CAN Bus Telemetry Logger',
  subtitle: 'Real-Time STM32 + CAN Transceiver Diagnostics Module',
  // Allowed values: 'EV & Powertrain' | 'Embedded & IoT' | 'UAV & Drones' | 'Battery & BMS' | 'Renewable Energy'
  category: 'Embedded & IoT',
  tags: ['STM32', 'CAN Bus', 'Embedded C', 'Diagnostics'],
  date: 'May 2026',
  status: 'Prototype Tested',
  featured: false,
  image: '/images/projects/project-10-can-logger.jpg',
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

### 5. Dedicated Engineering Project Pages (ResQ-Net & UAV Drone)
The portfolio uses clean hash-based client routing (compatible with GitHub Pages and static hosts with zero server rewrites):
- **Main Portfolio**: `/` (and section anchors `#home`, `#projects`, etc.)
- **ResQ-Net (AegisMesh)**: `#/projects/resq-net` (`src/pages/ResQNetPage.tsx` + `src/data/resqNet.ts`)
- **UAV Drone (F450)**: `#/projects/uav-drone` (`src/pages/UavDronePage.tsx` + `src/data/uavDrone.ts`)

#### Adding Real Hardware Photos to Gallery Placeholders
Gallery slots that display a **Technical Schematic Placeholder** show their suggested drop-in path (e.g., `public/images/uav/kk215-controller.jpg` or `public/images/resqnet/esp32-p4-board.jpg`). To replace any placeholder with a real photograph:
1. Save your photo into `public/images/uav/` or `public/images/resqnet/`.
2. Open `src/data/uavDrone.ts` or `src/data/resqNet.ts`, locate that item in `gallery`, change `kind: 'placeholder'` to `kind: 'photo'`, and add `src: '/images/...'`.

#### Enabling the Optional ResQ-Net Interactive Simulator
1. Place the standalone browser simulator bundle at `public/simulator/index.html` (and any relative assets under `public/simulator/`).
2. In `src/data/resqNet.ts`, set `hasSimulator: true`. The ResQ-Net page will automatically mount the embedded `<iframe>` preview and an **Open Simulator in New Tab** button.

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
