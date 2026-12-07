import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  plugins: [react()],
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
    proxy: { "/api": process.env.API_TARGET || "http://localhost:3001" },
  },
  preview: {
    host: "localhost",
    port: 5173,
    strictPort: true,
    proxy: { "/api": process.env.API_TARGET || "http://localhost:3001" },
  },
});
