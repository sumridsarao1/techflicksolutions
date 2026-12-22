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
│   │   └── sections/        Hero, services, engagement blueprint, testimonial, CTA, directory, page header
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

- **Home:** hero with one Workflow Automation example, six-row service overview, Cloud & DevOps representative engagement, one marketing testimonial at a time, compact closing action.
- **About:** working principles, capabilities accordions grouped by IT services and Digital marketing, experience figures, and marketing certifications.
- **Services:** all 15 services in two accordion groups, IT services and Digital marketing, with deep links and visible descriptions on mobile.
- **Work:** URL-synced discipline filters, a Cloud & DevOps representative engagement, and four digital marketing case studies.
- **Contact:** what happens next, MUI form with inline validation, indicative budget select, service interest checkboxes from `services.json`, and an honest mailto handoff.

## Content and Placeholders

The site is complete with placeholder configuration where real business details are still needed. No client results, tools, or testimonials are fabricated for the IT engagement.

### Fill before launch

- `src/data/site.ts`: replace `contact.email` (`your-email@example.com`) and add `phone`, `instagram`, and `linkedin` when available. Empty or `example.com` values are hidden or disabled. The contact form prepares a `mailto:` draft only when the email passes `isConfigured`.
- `src/data/portfolio.json`: the Cloud & DevOps entry is a representative engagement, not a client case study. Add confirmed `tools` to the engagement to show the tools block. If you have a real IT engagement, replace the entry and change its label and kind only when the details are real.
- Testimonials: the current quotes are all marketing feedback and the Home section is labeled accordingly. Confirm each quote is approved and accurate, or replace it. Add a verified IT quote and update the section heading when one is available.
- Confirm the marketing case-study figures before publishing, especially the `1.5x` and `1.25x` return-on-ad-spend values and the monthly budget ranges. Older source files had conflicting values; the current metric set omits the unclear `85% ROAS` and `$30K monthly revenue` figures.

### How the content is modeled

- Services, capabilities, and testimonials live in `src/data/services.json`, `src/data/skills.json`, and `src/data/testimonials.json`. Typed helpers in `src/data/services.ts` expose the service list and groups.
- Work lives in one `work` array in `src/data/portfolio.json`, typed by `src/data/work.ts`. Each item has `kind` (`engagement` or `case-study`), `discipline` (`it` or `marketing`), and `featured`.
- Engagements have a problem, approach steps, expected outcomes, measures, and optional tools. They do not carry metrics. Only `case-study` items carry metrics.
- The Home featured section and Work page share `EngagementBlueprint`, so the representative engagement stays consistent across surfaces.
- Work filters sync with `?discipline=it` and `?discipline=marketing`. The default view shows all five entries.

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
