# Rasak Akorede — Portfolio

A responsive React portfolio for cultural technologist Rasak Akorede. Built with React, TypeScript, Vite, and Tailwind CSS v4. The existing visual design, content, hash-based project dossiers, image galleries, and interactions are preserved.

## Requirements

- Node.js 22 or newer
- npm 10 or newer

## Install and develop

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal. The project does not require environment variables for local development.

## Production build and preview

```sh
npm run build
npm run preview
```

The production output is written to `dist/`. Preview serves that built output locally.

## Deploying

### GitHub Pages

The repository is `korede123-tech/rasak.github.io`, so its GitHub Pages project URL is `https://korede123-tech.github.io/rasak.github.io/`. Pages publishes the built `dist/` files from the `gh-pages` branch.

To publish an update from macOS or Linux, build with the repository path and push the build output to the Pages branch:

```sh
VITE_BASE_PATH=/rasak.github.io/ npm run build
git subtree push --prefix dist origin gh-pages
```

The repository's Pages source should be set to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**.

### Vercel

Import the repository into Vercel and use the default `npm run build` command with `dist` as the output directory. Vite's default `/` base is correct for the Vercel domain.

All portfolio images are kept locally in `public/archive` and `public/projects`; the app resolves them against Vite's configured base path. Project detail views use URL hashes, so they work on static hosting without server-side route rewrites. The font families are loaded from Google Fonts, matching the original design.

## Project layout

```text
public/                 Original portfolio images and favicon
src/
  components/           Reusable UI components
  data/                 Project content and gallery metadata
  pages/                Main portfolio page
  utils/                Shared URL helpers
  App.tsx               Application shell
  index.css             Global styles and Tailwind theme
  main.tsx              React entry point
```

## Environment variables

No secrets or private credentials are required. `VITE_BASE_PATH` is an optional public build setting for static hosting; it is not a secret and defaults to `/` for local builds and Vercel.
