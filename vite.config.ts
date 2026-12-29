import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import satteri from "vite-plugin-satteri";
import { defineConfig } from "vite";

const base = process.env.BASE || "/";

export default defineConfig({
  base,
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      router: {
        routesDirectory: "routes",
        generatedRouteTree: "routeTree.gen.ts",
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    react(),
    satteri({
      features: {
        gfm: true,
        frontmatter: true,
      },
    }),
    tailwindcss(),
  ],
});
