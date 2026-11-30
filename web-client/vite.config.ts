import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  base: "/J.A.R.-Security/",

  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: (source, filename) => {
          if (filename.endsWith("functions.scss") || filename.endsWith("variables.scss")) {
            return source;
          }

          return `
            @use "@/styles/functions" as *;
            @use "@/styles/variables" as *;
            ${source}
          `;
        },
      },
    },
  },
});
