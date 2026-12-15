# HillSafe

HillSafe is an AI-based hill road condition monitoring and landslide risk assessment system. This repository currently contains the Phase 1 project foundation and a temporary setup verification screen.

## Technology stack

- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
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
├── pages/        # Route-level page components
├── layouts/      # Shared application layouts
├── services/     # API and external service integrations
├── hooks/        # Reusable React hooks
├── lib/          # Shared utilities and configuration
├── App.jsx       # Application root
├── App.css       # Component-level styles
├── index.css     # Tailwind and global styles
└── main.jsx      # React entry point
```

## Phase 1 verification

The temporary setup screen confirms that React, Vite, and Tailwind CSS are configured. It also shows the current Phase 1 completion status.
