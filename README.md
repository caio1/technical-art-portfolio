# Caio Lopes — Technical Art Portfolio

Portfolio presenting selected work in technical art, Unity tooling, production
pipelines, shaders, optimization, and AI-assisted development workflows.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and publishes the
site whenever the `main` branch is updated. It automatically supports both a
user site (`username.github.io`) and a project site
(`username.github.io/repository-name`).

To verify the static export locally:

```bash
npm run build:pages
```

The generated site is written to `out/`.
