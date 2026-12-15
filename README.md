# HillSafe

HillSafe is an AI-based hill road condition monitoring and landslide risk assessment system. The repository includes the project foundation, responsive application architecture, design system, public landing page, dashboard, image workflow, reports, and risk map.

## Technology stack

- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Lucide React
- Recharts
- Leaflet and React Leaflet
- Supabase JavaScript client
- Node.js tooling
- Vercel-compatible frontend deployment

TensorFlow.js and OpenCV.js integrations are intentionally deferred. No AI inference is performed by this frontend.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10 or newer

## Installation

```powershell
npm install
Copy-Item .env.example .env.local
```

For Supabase integration, replace the placeholder values in `.env.local`:

```text
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anonymous-key
```

Never add a Supabase service-role key to a `VITE_` environment variable or commit credentials.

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
│       ├── Select.jsx
│       └── upload/
├── pages/        # Route-level page components
│   ├── About.jsx
│   ├── Dashboard.jsx
│   ├── ImageAnalysis.jsx
│   ├── AnalysisResults.jsx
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
├── data/         # Demonstration datasets
├── styles/       # Design tokens
├── App.jsx       # Application root
├── App.css       # Component-level styles
├── index.css     # Tailwind and global styles
└── main.jsx      # React entry point
```

## Application routes

- `/`
- `/dashboard`
- `/analysis`
- `/analysis/:id`
- `/risk-map`
- `/reports`
- `/about`
- `/settings`

The root route displays the public landing page.

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/migrations/20261215000000_create_hillsafe_schema.sql`.
3. Confirm that the `reports` and `analysis_results` tables were created.
4. Confirm that the public `hillsafe-images` storage bucket was created with a 10 MB limit and the allowed image MIME types.
5. Copy the project URL and anonymous key into `.env.local`.
6. Restart the Vite development server.

The migration creates public read and anonymous insert policies for the MVP because the current frontend does not include authentication. It does not grant update or delete access. Add authentication and stricter RLS policies before exposing the application to untrusted users.

## Phases 7–10

- `/analysis/:id` displays report metadata and structured, unavailable, or pending analysis states.
- `/risk-map` displays saved report coordinates or explicitly labeled demonstration locations.
- `/reports` provides search, filters, sorting, pagination, report detail links, and CSV export.
- `/analysis` uploads validated images to Supabase Storage and creates pending report records.
- `/dashboard` separates saved database counts from clearly labeled demonstration statistics.
