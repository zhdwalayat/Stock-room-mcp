# Step 02 notes: Designing good tools

**Live `/mcp` URL:** _not deployed yet_

## What I built

_So far:_ copied my step 01 server into this folder as a new step (prompt 1). Next: a notes toolset (`list_notes`, `get_note`, `create_note`, `delete_note`) stored in Workers KV.

## Copying step 01 (2026-12-13)

- Copied: `src/`, `test/`, `package.json`, `package-lock.json`, `tsconfig.json`, `vitest.config.ts`, `wrangler.jsonc`, `worker-configuration.d.ts`.
- Skipped: `README.md`, `NOTES.md`, the Inspector screenshots, `node_modules/`, `.wrangler/`.
- Renamed `learn-mcp-step-01` to `learn-mcp-step-02` in `wrangler.jsonc`, `package.json`, `package-lock.json` and the server name in `src/index.ts`, so it deploys as its own Worker and step 01 stays live.
- `compatibility_date` set to 2026-12-13 (today in UTC).
- Still to run: `npm install`, `npm run typecheck`, `npm test`.

## Still to do

- [ ] Prompts 2 to 7
- [ ] Deploy and put the live `/mcp` URL at the top of this file
- [ ] Connect in Claude and ChatGPT, save `claude.png` and `chatgpt.png`
- [ ] Practice questions: `Practice: 1 _, 2 _, 3 _, …`

## Errors and fixes

_None yet._

## Reflection

_To write in my own words at the end of the step:_

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
