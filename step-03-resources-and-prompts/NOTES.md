# Step 03 notes: Resources and Prompts

Live server: https://learn-mcp-step-03.zahida-walayat4.workers.dev/mcp
Route: FDE Hackathon
Hours: in class ___ · at home ___ · total ___

## What I built and how to run it

The step 02 notes server, now with each note also published as a resource (`note://{id}`) and one prompt, `summarize_notes`, with an optional tag. Creating or deleting a note sends a resources list-changed notification to open `subscriptions/listen` streams.

Run it from this folder: `npm install`, then `npm run dev` (MCP endpoint at `/mcp` on the local address it prints). `npm test` runs the tests and `npm run typecheck` checks the types.

## Copying step 02 (2026-12-20)

- Copied: `src/index.ts`, `test/notes.test.ts`, `cloudflare.config.ts`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`.
- Skipped: `README.md`, `NOTES.md`, screenshots, `step-check*.md`, `tool-design-comparison.md`, `src/bad-tool.ts` (step 2 comparison only), `node_modules/`, `.cloudflare/`, `.wrangler/`.
- Renamed `learn-mcp-step-02` to `learn-mcp-step-03` in `cloudflare.config.ts`, `package.json`, `package-lock.json` and the server name in `src/index.ts`.
- `compatibilityDate` set to 2026-12-20 (today in UTC).
- Step 02 was already on `cloudflare.config.ts`, so no `cf migrate` was needed.
- KV namespace `learn-mcp-step-03-notes`: created 2026-12-20, ID `bed62cf65fa24d76916fc396e10cc14c` (bound as `NOTES`)

## My decisions

## Tool, resource or prompt?

| Feature | Kind | Why |
| --- | --- | --- |
| `create_note` | Tool | It changes data, and the model calls it with values taken from the chat |
| `delete_note` | Tool | It changes data and can't be undone, so it is marked destructive for the client to ask first |
| `list_notes` | Tool | The model needs to look up notes and their IDs by itself, page by page |
| `get_note` | Tool | The model needs a note's text in the middle of a task, without the user attaching it |
| `note://{id}` | Resource | Read-only data at a fixed address that the user or app chooses to attach |
| `summarize_notes` | Prompt | A ready-made request that the user picks |

Should anything move? Not now. `get_note` and `note://{id}` return the same data, and I keep both because clients differ in how they show resources. The summary steps in `summarize_notes` are a reusable procedure, so they could become a skill in step 10.

One gap to remember: `get_note` labels the note text as data, but `resources/read` returns the text alone, with the warning only in the resource's description.

## Why prompts are rarely used, and how skills differ

Prompts are rarely used because the user has to pick them; the model can't call them by itself. A skill is loaded by the model when a task needs it, so it can guide the work without the user choosing it. It doesn't enforce rules; the server's code does that. Not every client supports skills, so the connector's tools must also work without them.

| | MCP prompt | Skill served over MCP (step 10) |
| --- | --- | --- |
| Who picks it | The user, by hand | The model, when a request matches the skill's description. The client may ask for approval first |
| When it loads | When the user selects it | When a task needs it. At first only its name and description are visible |
| Strength | The model can't call it on its own | The model can use it without the user choosing it, but it is guidance, not enforcement |
| Setup | Comes with the connector | Comes with the connector, but the client must support the Skills extension |

## Practice

Practice:

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
