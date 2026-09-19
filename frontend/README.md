# ADVIK INFRA Frontend

This folder contains the main React + Vite frontend application for ADVIK INFRA.

## Project scope

The website showcases the company’s capabilities across civil engineering and infrastructure execution, including:

- company profile and credibility
- service offerings
- infrastructure capability overview
- selected projects and project detail pages
- contact and business inquiry flow
- Supabase-powered project data integration

## Tech stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- Supabase JS
- Leaflet for map-related functionality

## Run locally

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Then open the Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Important repository note

This folder is the application itself and is not a separate Git repository. The Git repository remains at the parent directory so the project remains organized under `frontend/` without breaking Git tracking.

## Environment configuration

If Supabase variables are required, ensure your local environment file contains values such as:

```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Notes

- This README reflects the current structure after the frontend was moved into the root `frontend/` folder.
- The app logic and design remain unchanged.
- This is documentation-only and does not alter functionality.
