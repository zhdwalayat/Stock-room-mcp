import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

// Runs the tests inside the Workers runtime, using the Worker in wrangler.jsonc.
export default defineConfig({
  // The first request starts the Worker, which can take longer than the 5s default.
  test: { testTimeout: 30_000 },
  plugins: [cloudflareTest({ wrangler: { configPath: "./wrangler.jsonc" } })],
});
