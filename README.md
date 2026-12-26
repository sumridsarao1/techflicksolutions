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

- **Home:** single-column hero with three working promises, six-row service overview, featured Cloud Infrastructure & DevOps project, compact closing action.
- **About:** working principles, capabilities accordions grouped by IT services and Digital marketing, and the handover checklist.
- **Services:** all 15 services in two accordion groups, IT services and Digital marketing, with deep links and visible descriptions on mobile.
- **Work:** URL-synced discipline filters and six selected client projects: four digital marketing and two IT.
- **Contact:** what happens next, MUI form with inline validation, indicative budget select, service interest checkboxes from `services.json`, and an honest mailto handoff.

## Content and Placeholders

The portfolio presents six selected client projects, kept anonymous by sector, with implemented features and stack details rather than performance metrics.

### Fill before launch

- `src/data/site.ts`: contact email and Instagram are configured; `phone` and `linkedin` are intentionally hidden until available. Empty or `example.com` values are hidden or disabled. The contact form prepares a `mailto:` draft only when the email passes `isConfigured`.
- `src/data/portfolio.json`: six client projects, anonymous by sector, covering four digital marketing and two IT projects. Update copy if any project details change; do not add client names or unverified metrics.
- `src/data/skills.json`: capability categories only; add certifications or experience figures only when they are real and can be verified.

### How the content is modeled

- Services and capabilities live in `src/data/services.json` and `src/data/skills.json`. Typed helpers in `src/data/services.ts` expose the service list and groups.
- Work lives in one `work` array in `src/data/portfolio.json`, typed by `src/data/work.ts`. Each project has `discipline` (`it` or `marketing`), `category`, and `featured`, plus a problem, implemented features, delivery steps, observable outcomes, and a stack.
- The Home featured section uses `EngagementBlueprint` for the featured project; the Work page uses it for the featured project and compact cards for the rest.
- Work filters sync with `?discipline=it` and `?discipline=marketing`. The default view shows all six projects.

## Deployment

The site deploys to GitHub Pages at the custom domain:

`https://www.techflicksolutions.com/`

`public/CNAME` keeps the custom domain bound across Actions deploys. `HashRouter` handles all client-side routes and deep links, so GitHub Pages does not need rewrite rules. The build base is `/`.

### One-time GitHub setup

1. Confirm the repository plan allows GitHub Pages for a private repository, or make the repository public.
2. Open the repository on GitHub and go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Ensure HTTPS enforcement is enabled after the first successful deployment.

### Automatic deployment

The workflow at `.github/workflows/deploy.yml` runs on pushes to `main` and can be started manually with `workflow_dispatch`. It:

1. Installs dependencies from the lockfile with `npm ci`.
2. Runs typecheck and the production build.
3. Verifies the built HTML, Pages marker, custom domain file, social image, robots file, and sitemap.
4. Uploads `dist` and deploys it to GitHub Pages.

Production builds disable source maps, split non-home routes into separate chunks, and generate `robots.txt`, `sitemap.xml`, canonical metadata, and absolute Open Graph and Twitter image URLs from the configured site URL.

### Base path and site URL

Defaults live in `vite.config.ts` and target the custom domain:

- `VITE_BASE_PATH`: `/`
- `VITE_SITE_URL`: `https://www.techflicksolutions.com/`

`public/CNAME` pins the GitHub Pages custom domain to `www.techflicksolutions.com` on every deploy. Set either variable locally in the environment or an untracked `.env.production` file. In GitHub Actions, add repository variables with the same names under **Settings > Secrets and variables > Actions > Variables**. Leave them unset to use the custom-domain defaults. Empty values fall back to the defaults, and supplied values are normalized to include a trailing slash.

To deploy to the default GitHub Pages project URL (`https://sumridsarao1.github.io/techflicksolutions/`) instead:

1. Remove the custom domain in **Settings > Pages > Custom domain** and delete `public/CNAME`.
2. Add the repository variable `VITE_BASE_PATH` with value `/techflicksolutions/`.
3. Add the repository variable `VITE_SITE_URL` with value `https://sumridsarao1.github.io/techflicksolutions/`.
4. Re-run the deployment workflow.

`public/og-image.png` is the static 1200x630 social preview image. Replace it if the brand or headline changes.
