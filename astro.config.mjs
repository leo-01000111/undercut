import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://undercut.leongorecki.eu",
  trailingSlash: "always",
  build: { format: "directory" },
});
