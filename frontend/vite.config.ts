import { defineConfig } from "vite";

// Builds the sidebar panel and the dashboard card straight into the integration,
// which serves them to HA. Shared code (lit) goes into one chunk.
export default defineConfig({
  build: {
    lib: {
      entry: {
        "timelines-panel": "src/timelines-panel.ts",
        "timelines-card": "src/timelines-card.ts",
      },
      formats: ["es"],
      fileName: (_format, name) => `${name}.js`,
    },
    rollupOptions: {
      output: { chunkFileNames: "chunks/[name]-[hash].js" },
    },
    outDir: "../custom_components/timelines/frontend",
    emptyOutDir: true,
    target: "es2021",
    minify: true,
  },
});
