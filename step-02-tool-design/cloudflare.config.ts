import { bindings, defineConfig } from "cf/config";
// Importing the entrypoint this way lets "cf workers types" see what it exports.
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		// The Worker's name on Cloudflare. Each step deploys as its own Worker.
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-13",
		entrypoint,
		observability: {
			enabled: true,
		},
		env: {
			// The notes store (Workers KV), shared by every copy of the Worker.
			// The ID is not a secret. Locally, dev and the tests use a pretend KV.
			NOTES: bindings.kv({
				id: "6149f2862a094f8580adeee6c4429c0c",
			}),
		},
	},
});
