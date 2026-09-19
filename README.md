# ADVIK INFRA

ADVIK INFRA is a civil engineering and infrastructure company website built with React and Vite. The frontend application is organized inside the root-level `frontend/` folder while keeping a single Git repository at the project root.

## Project overview

This application presents ADVIK INFRA as a civil engineering and infrastructure contractor focused on:

- industrial and power sector works
- civil and structural execution
- residential and commercial construction
- infrastructure project portfolio and details
- company profile, services, and contact information

The site is designed to present project credibility, technical capability, and execution experience in a polished and modern format.

## Repository structure

```text
ADVIK-INFRA/
├── .git/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── index.html
│   ├── .env
│   ├── .env.example
│   └── README.md
└── README.md
```

## Tech stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- Supabase JS client
- Leaflet / React Leaflet

## Frontend location

The active application is inside:

- `frontend/src/`
- `frontend/public/`
- `frontend/package.json`
- `frontend/vite.config.js`
- `frontend/.env`

## Environment variables

The app may use Supabase configuration values stored in `frontend/.env`.

Example:

```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Run locally

From the repository root:

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

Then open the URL shown by Vite, typically:

- http://localhost:5173/
- or another available port if 5173 is occupied

## Production build

```bash
cd frontend
npm run build
```

## Linting

```bash
cd frontend
npm run lint
```

## Notes

- The repository root contains the single Git repository.
- The frontend application is intentionally stored in `frontend/`.
- This repository is structured for project tracking and deployment without creating a nested Git repository.
- Documentation updates only; no application logic or design changes were made.
