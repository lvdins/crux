import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Vite's default es2020 target makes esbuild rewrite `||=`, and minified it
  // drops the `let` in xterm's requestMode: every DECRQM query (Codex sends
  // one on start) then throws and the terminal stops drawing.
  build: { target: "es2021" },
  server: {
    port: 5180,
    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/ws": { target: "ws://127.0.0.1:8787", ws: true },
    },
  },
});
