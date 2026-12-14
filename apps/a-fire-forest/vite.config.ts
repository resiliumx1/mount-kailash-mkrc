import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: process.env.VITE_HASH_ROUTER ? "./" : "/",
  plugins: [react()],
  publicDir: path.resolve(__dirname, "../../shared/public"),
  resolve: { alias: { "@shared": path.resolve(__dirname, "../../shared"), "@": path.resolve(__dirname, "src") } },
  server: { fs: { allow: [path.resolve(__dirname, "../..")] } },
});
