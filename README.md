# Pro Map Consultancy Static Website

A static government-advisory website built with Astro, TypeScript and Tailwind CSS.

## Requirements

- Node.js 22 or newer
- npm 10 or newer

## Local development

```powershell
npm install
npm run dev
```

Open the local address printed by Astro, typically `http://localhost:4321`.

## Production build

```powershell
npm run build
npm run preview
```

The deployable static files are generated in `dist/`.

## Contact form

The contact form is intentionally inactive until an external form endpoint is
configured. Copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` to an
approved form destination.

Never place private API keys or credentials in `PUBLIC_*` environment variables.
The form destination must be tested end-to-end before launch, and the consent
text and data-handling notice must receive approval.

## Deployment

### GitHub Pages

1. Confirm the public domain.
2. In the repository settings, open **Pages** and set **Build and deployment** to **GitHub Actions**.
3. Set `site` in `astro.config.mjs`.
4. Set `base` in `astro.config.mjs` only for a repository-subpath deployment.
5. Use the included GitHub Actions workflow or another supported Pages deployment.
6. Configure HTTPS and, for a custom domain, DNS settings.
7. Verify direct routes, assets, metadata and `/404.html`.

No backend or database is required.

## Image source

The hero image is sourced from Unsplash and stored locally in
`public/images/hero-infrastructure.jpg`.
