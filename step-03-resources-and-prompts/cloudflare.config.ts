import { bindings, defineConfig } from "cf/config";
// Importing the entrypoint this way lets "cf workers types" see what it exports.
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		// The Worker's name on Cloudflare. Each step deploys as its own Worker.
		name: "learn-mcp-step-03",
		compatibilityDate: "2026-12-20",
		entrypoint,
		observability: {
			enabled: true,
		},
		env: {
			// The notes store (Workers KV), shared by every copy of the Worker.
			// The ID is not a secret. Locally, dev and the tests use a pretend KV.
			// This is step 03's own namespace (learn-mcp-step-03-notes).
			NOTES: bindings.kv({
				id: "bed62cf65fa24d76916fc396e10cc14c",
			}),
		},
	},
});
