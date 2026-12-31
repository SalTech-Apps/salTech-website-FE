import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Connect, type Plugin } from "vite";

import { createApiRouter } from "./express/routes.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Serves `/api/*` during `react-router dev` / `vite preview` before RR (Express wins for `/api/health` locally). */
function saltechApiDevPlugin(): Plugin {
  function mountApi(middlewares: Connect.Server): void {
    const app = express();
    app.disable("x-powered-by");
    app.use("/api", createApiRouter());
    middlewares.use(app);
  }

  return {
    name: "saltech-api-dev",
    enforce: "pre",
    configureServer(server) {
      mountApi(server.middlewares);
    },
    configurePreviewServer(server) {
      mountApi(server.middlewares);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [saltechApiDevPlugin(), reactRouter(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./app"),
    },
    dedupe: ["react", "react-dom", "react-router", "react-router-dom"],
  },
  ssr: {
    // Vercel's runtime turns off two Node.js features (require(esm) and ES
    // module syntax detection) that some packages need, so loading them from
    // node_modules crashes every page. Put all of them in the server bundle.
    // Builds only: the dev server can't inline CommonJS packages like React.
    noExternal: command === "build" ? true : undefined,
  },
  server: {
    port: 8080,
    strictPort: true,
    host: true,
    watch: {
      ignored: ["**/content/**"],
    },
    allowedHosts: ["hosted.app", "saltechapps.com", "www.saltechapps.com"],
  },
  preview: {
    port: 8080,
    strictPort: true,
    host: true,
  },
  define: {
    global: "globalThis",
  },
}));
