import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: process.env.VITE_HASH_ROUTER ? "./" : "/",
  plugins: [react()],
  publicDir: path.resolve(__dirname, "../../shared/public"),
  resolve: { alias: { "@shared": path.resolve(__dirname, "../../shared"), "@": path.resolve(__dirname, "src") } },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/framer-motion")) return "motion";
          if (id.includes("node_modules/@supabase")) return "supabase";
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
          if (id.includes("/shared/data/")) return "snapshot";
        },
      },
    },
  },
  server: { fs: { allow: [path.resolve(__dirname, "../..")] } },
});
