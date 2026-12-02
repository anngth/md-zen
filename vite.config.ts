import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src",
      "@components": "/src/components",
      "@lib": "/src/lib",
      "@utils": "/src/utils",
      "@types": "/src/types",
    },
  },
  build: {
    rolldownOptions: {
      input: ["index.html", "pdf.html"],
      output: {
        manualChunks: (id) => {
          // Split vendor libraries
          if (id.includes("node_modules")) {
            // CodeMirror packages - large dependency
            if (id.includes("@codemirror") || id.includes("codemirror")) {
              return "codemirror";
            }
            // React packages
            if (id.includes("react") || id.includes("react-dom")) {
              return "react";
            }
            // Markdown processing
            if (id.includes("marked") || id.includes("dompurify")) {
              return "markdown";
            }
            // PDF functionality (dynamically imported at runtime)
            if (id.includes("html2pdf")) {
              return "pdf";
            }
            // Other vendor packages
            return "vendor";
          }

          // Split app components
          if (id.includes("/src/components/")) {
            return "components";
          }

          // Keep the popup entry out of the editor's shared utilities.
          if (id.endsWith("/src/utils/pdf/runner.ts")) return;
          if (id.includes("/src/utils/") || id.includes("/src/lib/")) {
            return "utils";
          }
        },
        minify: {
          compress: {
            dropConsole: true,
          },
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
