# Portfolio Structure

This project uses a production-leaning Next.js App Router architecture with route code, reusable components, content, and site configuration separated cleanly.

## Folders

- `app/` - App Router entrypoints, layouts, metadata files, and route groups.
- `app/(marketing)/` - Public-facing portfolio routes and marketing pages.
- `components/` - Shared React components used across the site.
- `components/layout/` - Structural primitives like containers, skip links, and section shells.
- `components/sections/` - Homepage sections such as Hero, Experience, Projects, Skills, About, and Contact.
- `components/ui/` - Low-level reusable building blocks like buttons, pills, cards, and headings.
- `components/seo/` - SEO helpers such as structured data components.
- `config/` - Site-wide configuration like title, metadata, URLs, and social links.
- `content/` - Portfolio content, copy, metrics, project data, and navigation items.
- `lib/` - Shared helper utilities.
- `types/` - Shared TypeScript types for content and component contracts.
- `public/` - Static assets like profile images, resumes, icons, and social preview images.

## Principles

- Keep route files thin and compose sections from reusable components.
- Keep copy and structured data outside components whenever possible.
- Centralize SEO and brand metadata in `config/`.
- Prefer shared UI primitives over repeating styles in section files.

## Deployment

The site is configured for static export and GitHub Pages deployment.

- Local build: `npm run build`
- Output folder: `out/`
- GitHub Pages workflow: `.github/workflows/pages.yml`
- Production URL: `https://ayankumar8777.github.io/My_Portfolio`
