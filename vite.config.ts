import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const securityHeaders = JSON.parse(
  readFileSync(new URL("./config/security-headers.json", import.meta.url), "utf8"),
);
const prerenderedRoutes = new Set([
  "/projects/worksync-ai",
  "/projects/bank-transaction-system",
  "/projects/music-streaming-backend",
  "/projects/imagify",
]);

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "phase6-prerender-route-aliases",
      configurePreviewServer(server) {
        server.middlewares.use((request, _response, next) => {
          const requestUrl = request.url ?? "/";
          const [pathname = "", suffix = ""] = requestUrl.split(/(?=[?#])/, 2);
          if (prerenderedRoutes.has(pathname)) {
            request.url = `${pathname}/${suffix}`;
          }
          next();
        });
      },
    },
  ],
  preview: {
    headers: securityHeaders,
  },
  test: {
    environment: "jsdom",
    restoreMocks: true,
    clearMocks: true,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
});
