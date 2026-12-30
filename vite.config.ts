import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  const requestedBase = env.VITE_BASE_PATH || "/"
  const base = `/${requestedBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/")

  return {
    base,
    plugins: [react(), tailwindcss()],
    server: {
      host: "0.0.0.0",
      port: Number(env.PORT || 8443),
      strictPort: true,
    },
    preview: {
      host: "0.0.0.0",
      port: Number(env.PORT || 8443),
      strictPort: true,
    },
  }
})
