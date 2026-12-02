import { defineConfig } from "vite";

// Builds one ES module straight into the integration, which serves it to HA.
export default defineConfig({
  build: {
    lib: {
      entry: "src/timelines-panel.ts",
      formats: ["es"],
      fileName: () => "timelines-panel.js",
    },
    outDir: "../custom_components/timelines/frontend",
    emptyOutDir: true,
    target: "es2021",
    minify: true,
  },
});
