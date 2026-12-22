import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), svgr()],
  server: { port: 3000, open: true },
  // `pnpm run deploy` publishes this folder.
  build: { outDir: "build" },
  test: { globals: true },
});
