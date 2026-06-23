import { defineConfig } from "astro/config";

// Native Astro i18n routing.
// Default locale pt-BR is served at "/", the rest under "/en", "/es", "/zh-TW".
export default defineConfig({
  site: "https://poder.gg",
  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR", "en", "es", "zh-TW"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
