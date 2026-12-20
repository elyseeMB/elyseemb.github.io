import { defineConfig, passthroughImageService } from "astro/config";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import markdoc from "@astrojs/markdoc";
import mdx from "@astrojs/mdx";
import { langs } from "./config.ts";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  devToolbar: {
    enabled: false,
  },
  prefetch: false,
  trailingSlash: "ignore",
  output: "static",

  build: {
    inlineStylesheets: "always",
  },

  site: "https://eembouz.com/",
  i18n: {
    locales: [...langs, "en"],
    defaultLocale: "en",
  },

  image: {
    service: passthroughImageService(),
  },

  base: "/",

  integrations: [
    mdx(),
    markdoc(),
    sitemap({
      filter: (page) =>
        page !== "https://eembouz.com/404/" &&
        page !== "https://eembouz.com/505/" &&
        page !== "https://eembouz.com/fr/404/" &&
        page !== "https://eembouz.com/fr/505/",
      i18n: {
        defaultLocale: "en",
        locales: {
          fr: "fr-CA",
          en: "en-US",
        },
      },
    }),
    svelte(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
