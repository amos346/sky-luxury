# Sky City Luxury Light

Minimalist architectural lighting, bespoke crystal and brass chandeliers, and smart electrical engineering web application built with React, Vite, TypeScript, and Tailwind CSS.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 + `@vitejs/plugin-react`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & Icons:** `motion` (`motion/react`), `lucide-react`

## Project & Asset Structure

```text
.
├── index.html                  # Root HTML entry loading /src/main.tsx
├── package.json                # Dependencies & npm scripts
├── package-lock.json           # Locked dependency tree for clean npm install
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + Tailwind v4 configuration (outputs to dist/)
├── vercel.json                 # Vercel Vite framework & SPA rewrite config
├── .env.example                # Optional public environment variable template
├── .gitignore                  # Excludes node_modules, dist, .env.local
├── public/                     # Static public assets served from root /
│   ├── favicon.svg
│   └── images/
│       └── og-sky-city-chandelier.jpg
└── src/
    ├── main.tsx                # React mount entry
    ├── App.tsx                 # 7-section luxury landing page
    ├── index.css               # Tailwind v4 theme tokens
    ├── assets/
    │   └── images/             # High-res lighting & chandelier assets (ES imported)
    ├── components/
    │   ├── LuminaireIllustration.tsx
    │   ├── Navbar.tsx
    │   ├── SpecModal.tsx
    │   └── WhatsAppWidget.tsx
    └── data/
        └── lightingData.ts     # Structured catalog, scenes, specs, FAQs
```

### How Images Are Bundled

- **Component & Gallery Images (`src/assets/images/`):** Imported directly as ES modules inside `src/data/lightingData.ts` so Vite fingerprints and bundles them into `dist/assets/` for production.
- **Static Public Assets (`public/`):** Copied automatically by Vite into `dist/` and referenced with root-relative paths (`/favicon.svg`, `/images/og-sky-city-chandelier.jpg`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Typecheck and build for production:
   ```bash
   npm run lint
   npm run build
   ```
4. Preview the production `dist/` build locally:
   ```bash
   npm run preview
   ```

## Uploading to GitHub

Upload the **entire root project folder**—including `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `vercel.json`, `tsconfig.json`, `public/`, and `src/`—not just the `src/` directory.

```bash
git init
git add .
git commit -m "Initial commit: Sky City Luxury Light website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying to Vercel

1. Import your GitHub repository into [Vercel](https://vercel.com/).
2. Confirm these project settings (automatically matched by `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy. All static assets in `dist/assets/` and `dist/images/` are served directly, and client-side routing falls back cleanly to `index.html`.

## Environment Variables

No secret API keys or database credentials are required for this static frontend application. If you configure optional public variables (such as `VITE_SITE_URL`), add them in **Vercel Project Settings → Environment Variables** using the `VITE_` prefix only for non-sensitive public values.
