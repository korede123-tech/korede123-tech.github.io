/** Resolve files in `public/` under Vite's configured deployment base path. */
export function publicAsset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`
}
