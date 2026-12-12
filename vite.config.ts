import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The storefront talks to DummyJSON directly from the browser, so there is no proxy.
// The port is configurable so it can run beside the other apps on this machine.
const webPort = Number(process.env.STORE_PORT ?? "5190");

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: webPort,
    strictPort: true,
  },
});
