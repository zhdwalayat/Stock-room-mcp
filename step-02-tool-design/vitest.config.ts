import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

// Runs the tests inside the Workers runtime, using the Worker in cloudflare.config.ts.
export default defineConfig({
  // The first request starts the Worker, which can take longer than the 5s default.
  test: { testTimeout: 30_000 },
  plugins: [cloudflareTest({ config: true })],
});
