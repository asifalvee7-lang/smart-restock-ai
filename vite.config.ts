import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The storefront talks to DummyJSON directly from the browser, so there is no proxy.
// The port is configurable so it can run beside the other apps on this machine.
// VITE_BASE sets the asset path: GitHub Pages serves this repo from /smart-restock-ai/.
const webPort = Number(process.env.STORE_PORT ?? "5190");
const base = process.env.VITE_BASE ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: webPort,
    strictPort: true,
  },
});
