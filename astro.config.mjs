import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { REDIRECT_RULES, SITEMAP_EXCLUDED_PATHS } from "./src/data/redirects.mjs";

const astroRedirects = Object.fromEntries(
  REDIRECT_RULES.map((rule) => {
    const destPath = rule.to.split(/[?#]/)[0];
    const normalizedDest =
      destPath === "/" ? "/" : `${destPath.replace(/\/+$/, "")}/`;
    return [
      rule.from,
      {
        status: rule.status,
        // Astro static redirects do not support query/hash in destinations;
        // full query/hash targets are emitted to public/_redirects.
        destination: normalizedDest,
      },
    ];
  })
);

export default defineConfig({
  site: "https://dinh-duong-viet.pages.dev",
  output: "static",
  trailingSlash: "always",
  redirects: astroRedirects,
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        const normalized = path.replace(/\/+$/, "") || "/";
        return !SITEMAP_EXCLUDED_PATHS.has(path)
          && !SITEMAP_EXCLUDED_PATHS.has(normalized);
      },
    }),
  ],
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
