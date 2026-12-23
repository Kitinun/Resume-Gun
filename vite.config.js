import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";
import fs from "fs";

const packageJson = JSON.parse(fs.readFileSync("./package.json", "utf-8"));

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  define: {
    __APP_VERSION__: JSON.stringify(packageJson.version),
    __BUILD_DATE__: JSON.stringify(process.env.BUILD_DATE || new Date().toISOString()),
  },
  plugins: [
    react(),
    // Client build only; prerender.mjs refreshes index.html's copies afterwards.
    !isSsrBuild && viteCompression({ algorithm: "brotliCompress", ext: ".br" }),
    !isSsrBuild && viteCompression({ algorithm: "gzip", ext: ".gz" }),
  ],
  esbuild: {
    drop: ["debugger"],
    pure: ["console.log"], // Strip console.log; keep the console.info greeting
  },
  // The prerender bundle runs once in Node at build time: bundle everything into it.
  ssr: { noExternal: true },
  build: isSsrBuild
    ? { outDir: "dist-ssr", emptyOutDir: true }
    : {
        rollupOptions: {
          output: {
            manualChunks: {
              "react-vendor": ["react", "react-dom"],
              "framer-motion": ["framer-motion"],
              lucide: ["lucide-react"],
            },
          },
        },
      },
}));
