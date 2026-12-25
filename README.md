# Techflick Solutions

A proof-first IT services and digital marketing website built with React, Vite, TypeScript, and MUI. It presents technology and marketing services with short copy, clearly labeled proof, and one primary action per view.

## Core Expertise

### IT Services

- Cloud & DevOps
- Application Development
- AI Solutions
- Workflow Automation
- Website Development
- Ecommerce Solutions
- IT Consultancy

### Digital Marketing

- Social Media Marketing
- Performance Marketing
- Meta Ads Management
- Google Ads Management
- Lead Generation
- Marketing Strategy
- Campaign Optimization and Analytics
- Content Strategy

## Quick Start

Requires Node.js 22.12 or newer. The pinned local version is in `.nvmrc` (Node 22).

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

The dev server runs at `http://localhost:3000/techflicksolutions/`. The preview server for a production build runs at `http://localhost:4173/techflicksolutions/`.

Dependencies are aligned on Vite 8 and `@vitejs/plugin-react` 6, so `npm ci` works without peer-dependency flags.

## Project Structure

```
techflicksolutions/
├── .github/workflows/      GitHub Pages deployment workflow
├── .nvmrc                  Node 22 for local development and CI
├── public/                 Static assets, favicons, brand files, .nojekyll, og-image.png
├── src/
│   ├── components/
│   │   ├── atoms/           BrandMark
│   │   ├── layout/          Header, Footer
│   │   └── sections/        Hero, services, project blueprint, CTA, directory, page header
│   ├── data/                site.ts, typed data helpers, and JSON content files
│   ├── hooks/               useTheme with MUI ThemeProvider
│   ├── pages/               Home, About, Services, Work, Contact
│   ├── App.tsx              Shell, skip link, lazy routes, route titles and scroll handling
│   ├── main.tsx             HashRouter and theme provider entry
│   └── theme.ts             Custom MUI light and dark themes
├── index.html               Archivo font, metadata, early theme script
├── vite.config.ts           Vite config, Pages base, site URL metadata injection
└── package.json             Scripts and dependencies
```

## Design System

The site uses a custom MUI theme with Archivo, cobalt primary actions, cool neutral surfaces, 12px panels, 10px controls, and restrained elevation. Light and dark modes follow the system preference until the visitor picks a theme. Full token and component notes live in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

### Page Summary

- **Home:** hero with one Workflow Automation concept example, six-row service overview, featured Cloud Infrastructure & DevOps technical demonstration, compact closing action.
- **About:** working principles, capabilities accordions grouped by IT services and Digital marketing, handover checklist, and marketing certifications.
- **Services:** all 15 services in two accordion groups, IT services and Digital marketing, with deep links and visible descriptions on mobile.
- **Work:** URL-synced discipline filters and four concept projects and technical demonstrations: two digital marketing concepts and two IT demonstrations.
- **Contact:** what happens next, MUI form with inline validation, indicative budget select, service interest checkboxes from `services.json`, and an honest mailto handoff.

## Content and Placeholders

The portfolio presents concept projects and technical demonstrations only. No client identities, testimonials, or client results are shown.

### Fill before launch

- `src/data/site.ts`: contact email and Instagram are configured; `phone` and `linkedin` are intentionally hidden until available. Empty or `example.com` values are hidden or disabled. The contact form prepares a `mailto:` draft only when the email passes `isConfigured`.
- `src/data/portfolio.json`: all four projects are concept projects or technical demonstrations. If a real, verifiable client project becomes available, add it as a new entry with accurate details and a matching label. Do not add metrics or claims that have not been confirmed.
- `src/data/skills.json`: confirm the certification details are accurate and current before publishing.

### How the content is modeled

- Services and capabilities live in `src/data/services.json` and `src/data/skills.json`. Typed helpers in `src/data/services.ts` expose the service list and groups.
- Work lives in one `work` array in `src/data/portfolio.json`, typed by `src/data/work.ts`. Each project has `kind` (`concept` or `demonstration`), a visible `label`, `discipline` (`it` or `marketing`), `category`, and `featured`.
- Each project has a problem, scope, approach steps, expected outcomes, measures, and optional tools. Measures are described as what would be tracked, never as reported results.
- The Home featured section uses `EngagementBlueprint` for the featured project; the Work page uses it for the featured project and compact cards for the rest.
- Work filters sync with `?discipline=it` and `?discipline=marketing`. The default view shows all four projects.

## Deployment

The site deploys to GitHub Pages as a project site:

`https://sumridsarao1.github.io/techflicksolutions/`

`HashRouter` handles all client-side routes and deep links, so GitHub Pages does not need rewrite rules. The build base is `/techflicksolutions/`.

### One-time GitHub setup

1. Confirm the repository plan allows GitHub Pages for a private repository, or make the repository public.
2. Open the repository on GitHub and go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Ensure HTTPS enforcement is enabled after the first successful deployment.

### Automatic deployment

The workflow at `.github/workflows/deploy.yml` runs on pushes to `main` and can be started manually with `workflow_dispatch`. It:

1. Installs dependencies from the lockfile with `npm ci`.
2. Runs typecheck and the production build.
3. Verifies the built HTML, Pages marker, social image, robots file, and sitemap.
4. Uploads `dist` and deploys it to GitHub Pages.

Production builds disable source maps, split non-home routes into separate chunks, and generate `robots.txt`, `sitemap.xml`, canonical metadata, and absolute Open Graph and Twitter image URLs from the configured site URL.

### Base path and site URL

Defaults live in `vite.config.ts`:

- `VITE_BASE_PATH`: `/techflicksolutions/`
- `VITE_SITE_URL`: `https://sumridsarao1.github.io/techflicksolutions/`

Set either variable locally in the environment or an untracked `.env.production` file. In GitHub Actions, add repository variables with the same names under **Settings > Secrets and variables > Actions > Variables**. Leave them unset to use the project-site defaults. Empty values fall back to the defaults, and supplied values are normalized to include a trailing slash.

For a custom domain:

1. Add the domain in **Settings > Pages > Custom domain** and configure DNS with your provider.
2. Add the repository variable `VITE_BASE_PATH` with value `/`.
3. Add the repository variable `VITE_SITE_URL` with value `https://your-domain.example/`.
4. Re-run the deployment workflow.

If the repository is renamed, update the default `VITE_BASE_PATH` and `VITE_SITE_URL` in `vite.config.ts`, or override them in the workflow environment.

`public/og-image.png` is the static 1200x630 social preview image. Replace it if the brand or headline changes.
