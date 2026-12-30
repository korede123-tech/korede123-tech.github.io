# Rasak Akorede — Portfolio

React + Vite + Tailwind CSS v4 portfolio.

## Development

- Install dependencies with `npm install`.
- Start local development with `npm run dev`.
- Create a production build with `npm run build` and preview it with `npm run preview`.

## Project structure

- `src/main.tsx` mounts the application and imports global styles.
- `src/App.tsx` is the application shell.
- `src/pages/` contains page-level UI.
- `src/components/` contains reusable UI components.
- `src/data/` contains portfolio project content.
- `src/utils/` contains shared helpers.
- `src/index.css` is the Tailwind CSS v4 global stylesheet and theme.
- `public/` contains the original portfolio images and favicon.

## Styling

This project uses Tailwind CSS v4 through `@tailwindcss/vite`. Keep CSS imports first in `src/index.css`. Put global element styles inside `@layer base` so Tailwind utilities continue to override them.

## Code quality

- Keep the existing portfolio's visual identity and behavior intact unless explicitly asked to change them.
- Use double quotes for strings containing apostrophes, or escape apostrophes in single-quoted strings.
- Ensure JSX tags are closed and braces are balanced.
- Export page and component modules as default exports.
