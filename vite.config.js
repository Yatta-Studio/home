import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite 8 (Rolldown bundler + Oxc transformer) defaults are exactly what this
// project needs — input is the root index.html, outDir is "dist" — so no
// build.rollupOptions is required. Keeping the config minimal also avoids the
// Rolldown-incompatible manualChunks/rollupOptions shapes and the ESM
// __dirname footgun the previous explicit input relied on.
//
// `base: "./"` makes every asset reference in dist/index.html relative, so the
// built folder is portable (openable from any path or served from a sub-route,
// not just the domain root).
export default defineConfig({
    plugins: [react()],
    base: "./",
});
