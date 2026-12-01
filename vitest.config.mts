import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  esbuild: { jsx: "automatic" },
  test: {
    environment: "jsdom",
    coverage: {
      include: ["{app,components,hooks,lib}/**/*.{ts,tsx}"],
      reporter: ["text-summary"],
    },
  },
})
