# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio/blog site (codelsior.fr) built with Astro, based on the Aria template. Content is in French.

## Commands

- **Dev server:** `pnpm dev` (port 4321)
- **Build:** `pnpm build` (runs `astro check` then `astro build`).
- **Preview production build:** `pnpm preview`
- **Lint/format:** `npx biome check --write --unsafe <files>` (`--apply-unsafe` no longer exists in Biome 2.x). **Never point Biome's unsafe fixes at `.astro` files:** it does not see template usage and deletes every import from the frontmatter.
- **Type check only:** `pnpm astro check`

Package manager is **pnpm** only (version pinned by `packageManager` in `package.json`, also used by Docker; do not add a `package-lock.json`). Node version: 24 (see `.node-version`; Astro 7 needs ≥ 22.23.4).

For CVE checks, run `pnpm audit` without `--prod`: every dependency is in `devDependencies`, so `--prod` always reports nothing. Security overrides for transitive packages are in `pnpm-workspace.yaml`.

## Architecture

**Framework:** Astro 7.x with Tailwind CSS and TypeScript.

- `src/pages/` — File-based routing. Dynamic routes use `[slug].astro` pattern.
- `src/layouts/` — Three layouts: `main.astro` (base), `post.astro` (blog posts), `project.astro` (project pages).
- `src/components/` — Astro server-side components. `home/` subfolder contains homepage sections.
- `src/content/post/` — Markdown blog posts using Astro Content Collections. Schema defined in `src/content/config.js` (title, description, dateFormatted).
- `src/collections/` — Static JSON data files (`menu.json`, `projects.json`, `experiences.json`) consumed by components.
- `src/collections/services.ts` — The four offer pillars (copy, offers, FAQ), in display order; drives `/services/[slug]` landings, the home pillar grid (`services-grid.astro`), menu, footer and sitemap. The copy deliberately avoids company-size targeting (TPE/PME). `aliases` lists a service's former slugs after a merge: it feeds both the redirects (`serviceRedirects` → `astro.config.mjs`, mirrored as 301s in `nginx.prod.conf`) and `matchesService()`, so projects (`services` field in `projects.json`) and posts (`services` frontmatter) tagged with an old slug stay attached without being edited.
- `src/config.ts` — Contact email, availability, savings claim, the Bonjour Fun proof sentence (`proof`, reused on the home hero and every service's « Pourquoi moi »; keep the figures identical everywhere), Cal.com booking URLs and Umami settings.
- `src/components/landing/` — Reusable landing sections (services grid, booking button, offer card, FAQ, CTA banner, testimonials hidden while `testimonials.ts` is empty).
- `src/assets/css/main.css` — Tailwind base + custom CSS animations (dark mode, sticky header).
- `src/assets/js/main.js` — Client-side JS for dark mode toggle, sticky header, and mobile menu.

## Key Conventions

- Dark mode uses Tailwind's `class` strategy with localStorage persistence.
- All styling is Tailwind utility classes; blog post content uses `@tailwindcss/typography` prose classes.
- Formatting: 2-space indentation, LF line endings (see `.editorconfig`).
- Biome handles both linting and import organization.
