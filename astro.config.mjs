import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// Native Astro i18n routing.
// Default locale en is served at "/", the rest under "/pt-BR", "/es", "/zh-TW".
export default defineConfig({
  site: "https://poder.gg",

  i18n: {
    defaultLocale: "en",
    locales: ["en", "pt-BR", "es", "zh-TW"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  adapter: cloudflare()
});