// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://qoritum.com",

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@images": "/src/assets",
      }
    }
  },

  integrations: [react()],
  adapter: vercel()
});