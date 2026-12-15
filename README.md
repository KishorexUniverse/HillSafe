# HillSafe

HillSafe is an AI-based hill road condition monitoring and landslide risk assessment system. The repository currently contains the Phase 1 project foundation and Phase 2 website architecture.

## Technology stack

- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Lucide React
- Node.js tooling
- Vercel-compatible frontend deployment

Backend, Supabase, TensorFlow.js, and OpenCV.js integrations are intentionally deferred to later phases.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10 or newer

## Installation

```powershell
npm install
Copy-Item .env.example .env.local
```

## Run the development server

```powershell
npm run dev
```

Open the local URL shown by Vite, typically `http://localhost:5173`.

## Create a production build

```powershell
npm run build
```

The generated production files are written to `dist/`.

## Preview the production build

```powershell
npm run preview
```

## Project structure

```text
src/
├── assets/       # Images, icons, and other static assets
├── components/   # Reusable UI components
│   ├── Navbar.jsx
│   ├── PageHeader.jsx
│   ├── PlaceholderPage.jsx
│   ├── Sidebar.jsx
│   └── ui/
│       ├── Badge.jsx
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       ├── SectionHeader.jsx
│       └── Select.jsx
├── pages/        # Route-level page components
│   ├── About.jsx
│   ├── Dashboard.jsx
│   ├── ImageAnalysis.jsx
│   ├── Reports.jsx
│   ├── RiskMap.jsx
│   └── Settings.jsx
├── layouts/      # Shared application layouts
│   └── MainLayout.jsx
├── styles/
│   └── design-tokens.css
├── services/     # API and external service integrations
├── hooks/        # Reusable React hooks
├── lib/          # Shared utilities and configuration
├── App.jsx       # Application root
├── App.css       # Component-level styles
├── index.css     # Tailwind and global styles
└── main.jsx      # React entry point
```

## Application routes

- `/dashboard`
- `/analysis`
- `/risk-map`
- `/reports`
- `/about`
- `/settings`

The root route redirects to `/dashboard`.

## Phase 2 architecture

The application uses a shared responsive sidebar, navbar, and page layout. The current pages are placeholders for later feature phases.

## Phase 3 design system

The application uses centralized color, typography, spacing, radius, shadow, icon, focus, and status tokens. Reusable UI components provide consistent buttons, cards, badges, form controls, and section headers across all routes.
