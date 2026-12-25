# Design System

**Direction:** Proof first product site. Every view carries one clear claim, one proof artifact, and one primary action. MUI is the single component and styling system.

## Architecture

- **Framework:** React 18, Vite 8, TypeScript, React Router HashRouter. Non-home routes are lazy loaded with an accessible Suspense fallback.
- **Runtime:** Node.js 22.12 or newer, pinned to Node 22 in `.nvmrc` and the deployment workflow.
- **UI system:** MUI 9 with Emotion. No Tailwind, PostCSS, Autoprefixer, or animation library.
- **Theme:** `src/theme.ts` builds light and dark MUI themes. `src/hooks/useTheme.tsx` wraps the app in `ThemeProvider` and `CssBaseline`, persists the choice in `localStorage` under `theme`, and follows the operating system preference until the visitor chooses a theme.
- **Icons:** Lucide React, decorative icons marked `aria-hidden`.
- **Font:** Archivo variable, loaded once from Google Fonts in `index.html`.
- **Deployment:** GitHub Pages project site at `/techflicksolutions/` with default base `/techflicksolutions/` and site URL `https://sumridsarao1.github.io/techflicksolutions/`. `vite.config.ts` injects canonical and social metadata and generates `robots.txt` and `sitemap.xml` from the site URL. Override with `VITE_BASE_PATH` and `VITE_SITE_URL` for a custom domain.

## Theme Tokens

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F6F7F9` | `#0B0E18` |
| Paper | `#FFFFFF` | `#111625` |
| Tonal surface | `#EEF1F6` | `#141B2C` |
| Tonal accent | `#E8EEFF` | `#17233D` |
| Primary | `#2251F5` | `#6E8BFF` |
| Text primary | `#10141F` | `#F4F6FB` |
| Text secondary | `#4B5568` | `#B6BFD0` |
| Divider | `#DCE2EC` | `#252E44` |

- Primary buttons use `primary.contrastText` for WCAG AA contrast in both modes.
- Elevation is restrained. Most surfaces use a 1px divider border, no shadow. Featured cards use theme shadow level 2.
- Radius: 12px surfaces, 10px buttons and inputs, pill chips and filter buttons.
- Grouping comes from tonal panels and dividers, not decorative rules.

## Typography

- **Family:** Archivo for every role.
- **Hero H1:** desktop `clamp(3.4rem, 5.6vw, 4.75rem)`, mobile `clamp(2.65rem, 11vw, 3.4rem)`, weight 800, tight tracking.
- **Page H1:** `clamp(2.25rem, 4.8vw, 3.5rem)`, weight 700.
- **Section H2:** `clamp(1.75rem, 3vw, 2.5rem)`, weight 700.
- **Card H3:** `clamp(1.25rem, 2vw, 1.5rem)`.
- **Subheading H4:** 17px, weight 600.
- **Body:** 16px base, 15px compact, line height 1.6 to 1.65.
- No uppercase labels, italic emphasis, serif display faces, or gradient text.

## Component Conventions

- **App shell:** MUI `AppBar` + `Toolbar` + `Drawer`, sticky header, 64px mobile, 72px desktop, compact two-row `Box` footer.
- **Buttons:** MUI `Button` and `IconButton`. Minimum 44px target. One contained primary action per viewport. No arrow glyphs appended to labels.
- **Cards and surfaces:** MUI `Paper` and `Box` grids. Featured artifacts use theme elevation 2. Supporting panels use tonal fills.
- **Accordions:** MUI `Accordion`, `AccordionSummary`, `AccordionDetails` with Lucide `ChevronDown` expand icon. Used for service details, case-study approach, and skills categories.
- **Filters:** MUI `ToggleButtonGroup` with exclusive selection, pill styling, and URL-synced `discipline` query parameter.
- **Forms:** MUI `TextField`, `Select`, `Checkbox`, `FormControl`, `FormLabel`, `Alert`, inline errors, focus on first invalid field, and a mailto handoff that never claims automatic delivery.
- **Chips:** MUI `Chip` for categories, industries, platforms, measures, representative-engagement labels, and capability groups.
- **Layout:** MUI `Container maxWidth="lg"`, `Stack` and CSS grid `Box` layouts.

## Page Composition

- **Home:** four blocks. Hero with one Workflow Automation concept example card, six-row service overview covering all service families, featured Cloud Infrastructure & DevOps technical demonstration with a visible process, compact closing action. No stats band, no testimonials, and no separate services directory.
- **Services:** shared `PageHeader` and all 15 services in two accordion groups, IT services and Digital marketing. Each opens the problem, how we work, and value delivered. Deep links such as `#/services#cloud-and-devops` open and scroll to the service; group anchors such as `#/services#it-services` scroll to the group.
- **About:** compact intro, two working principles, capabilities accordions with IT categories first, experience metrics and marketing certifications in one paper.
- **Work:** shared `PageHeader`, discipline pill filters (All, IT services, Digital marketing), the featured technical demonstration blueprint, then three compact concept and demonstration cards with scope, expected outcomes, measures, approach accordions, and optional tools. Filters sync with `?discipline=it` and `?discipline=marketing`.
- **Contact:** what happens next, MUI form with inline validation, indicative budget select, service interest checkboxes derived from `services.json`, a clear notice when email is not configured, and an honest status message after submit.

## Content Rules

- Plain sentence case with periods, commas, and colons. No em dashes, middle dots, arrow glyphs, or decorative numbered labels.
- Show each project metric once. Titles and summaries do not repeat numbers that already appear in metric blocks.
- Keep claims tied to data already in `src/data/*.json`. Do not invent offers, clients, or results. Use the company voice (we, our) for services, process, and contact steps.
- Concept projects and technical demonstrations show a problem, scope, approach, expected outcomes, and measures. Never label them as completed client work, never add fabricated metrics, and keep the "Concept project" or "Technical demonstration" chip visible.
- Tools are hidden when the tool list is empty. Only list tools genuinely used in the demonstration; no placeholder tool names or credentials.
- Contact placeholders stay hidden or gated by `isConfigured`. A placeholder email must not open a mailto draft to a fake inbox.
- Do not display testimonials or client results unless they are real, verified, and approved. The previous unverified marketing testimonial slider has been removed.

## Accessibility

- Skip link focuses `main#main-content` without changing the hash route.
- Focus-visible rings use a 3px translucent primary outline.
- Route changes update `document.title` and scroll to top or to a deep-link hash.
- Reduced motion turns off smooth scrolling and transitions through `prefers-reduced-motion`.
- Mobile drawer traps focus through MUI `Drawer` and closes on navigation.
- All interactive controls have accessible names from visible text or `aria-label`.
- Light and dark palettes keep body text and control text at WCAG AA contrast.

## File Map

- `src/theme.ts`: palette, typography, shadows, component overrides.
- `src/hooks/useTheme.tsx`: theme context, system preference sync, storage sync, theme-color meta update.
- `src/App.tsx`: shell, skip link, route effects, lazy route loading, header and footer.
- `src/components/layout/`: `Header`, `Footer`.
- `src/components/atoms/BrandMark.tsx`: logo image.
- `src/components/sections/`: `PageHeader`, `HeroSection`, `ServicesGrid`, `EngagementBlueprint`, `FeaturedEngagement`, `ContactCTA`, `ServiceDirectory`.
- `src/pages/`: `index.tsx`, `about.tsx`, `services.tsx`, `portfolio.tsx`, `contact.tsx`.
- `src/data/`: `site.ts`, `services.ts`, `work.ts`, `services.json`, `portfolio.json`, `skills.json`.
- `vite.config.ts`: Pages base, site URL metadata injection, generated `robots.txt` and `sitemap.xml`, production build settings.
- `.github/workflows/deploy.yml`: GitHub Pages build and deployment workflow.
