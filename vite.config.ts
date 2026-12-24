import { existsSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Static build for GitHub Pages: every page is prerendered to HTML in dist/client.
export default defineConfig({
  base: "/virenpadarthi-productdev/",
  define: {
    __HAS_LOCAL_RESUME__: JSON.stringify(existsSync("public/viren-padarthi-resume.pdf")),
  },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
    }),
    viteReact(),
  ],
});
