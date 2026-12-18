# EnriqueTamamesWeb

Personal site at https://web.enriquetamames.com, built with [Astro](https://astro.build).

## Develop

```sh
corepack enable
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-check + static build to dist/
pnpm test     # Playwright smoke + accessibility tests (needs `pnpm exec playwright install chromium` once)
```

## Edit content

- Experience: one Markdown file per entry in `src/content/experience/`.
- Projects: one Markdown file per project in `src/content/projects/`, cover images in `src/assets/projects/`.
- Skills and intro text: `src/pages/index.astro`.

Frontmatter is validated by the schemas in `src/content.config.ts`; the build fails on a bad field.

## Deploy

Every push to `master` runs `.github/workflows/docker.yml`: it builds the Docker image (nginx serving the static build),
runs the Playwright tests against it, pushes `ghcr.io/enrtama/enriquetamames-web:latest` and `:<sha>`, then calls the
Coolify deploy webhook. Required repo secrets: `COOLIFY_WEB_WEBHOOK`, `COOLIFY_TOKEN`.
