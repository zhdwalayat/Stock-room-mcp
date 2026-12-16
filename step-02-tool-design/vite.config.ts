import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

// Cloudflare's Vite plugin builds the Worker described in cloudflare.config.ts.
export default defineConfig({
  plugins: [cloudflare()],
});
