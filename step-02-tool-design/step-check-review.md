# Check of step-02-tool-design before commit

Checked on 2026-12-16 with the work-checker skill. The code's report is [`step-check.md`](step-check.md) (saved unedited). **Its self-test failed 3 of 38 tests on this PC, so don't rely on it alone.** The commands below were re-run by hand. The leads are Claude's reading: check them yourself.

**Where it ran:** the Code tab, with `--run --live`.

## 1. What the code found, and what a run by hand showed

- "`npm typecheck` exited with code 127": by hand, `npm run typecheck` exits 0.
- "`npm test` exited with code 127": by hand, 12 of 12 tests pass (after the test changes below).
- Live server "HTTP 403 ... Error 1010": with `curl`, `tools/list` answers and lists the notes tools. Likely Cloudflare blocking the checker's Python client.
- Real: the step still uses `wrangler.jsonc` and `wrangler`, not `cloudflare.config.ts` and `cf` (AGENTS.md, "Copying a step"). Five exceptions come from this one cause.
- Real: `NOTES.md` has no Route, Hours or Practice line, and the three reflection lines are empty.

## Changed during this check

- `test/notes.test.ts`: the bad-cursor test could pass without checking anything, so it now forces the failure. Added tests for deleting a missing ID and for paging.
- `src/bad-tool.ts`: a comment said "Reads and deletes"; the tool adds and deletes.
- The live server was not redeployed; `src/index.ts` was not changed.

## 2. Submission checklist

- Fork synced: can't tell from the files.
- Code in the step folder and pushed: not yet committed or pushed.
- No secrets committed: evidence found (checker's secret scan).
- Deployed and `/mcp` works: evidence found (live `tools/list` by hand).
- Works in Claude: evidence found (`NOTES.md` results, `claude*.png`).
- Works in ChatGPT: evidence found (`NOTES.md` results, `chatgpt.png`).
- Screenshots: present, not yet committed.
- `NOTES.md` starts with the live URL: evidence found (line 3).
- Reflection: missing (lines 120 to 122).
- Tag and form: not done.

## Grades (self-check only, not the grader's)

- Correctness: 8.5. Tests pass and both clients pick the tools, but the step isn't on `cf`.
- Security and tenant isolation: 9. No secrets; note text is labelled as data. No sign-in yet (step 4), so anyone with the URL can read and delete notes: use made-up data only.
- Clarity: 9.5.

## 3. Not checked

ChatGPT and Claude themselves (only your notes and screenshots), and whether ChatGPT asked before deleting.

## 4. Your decisions

- Convert to `cf` before committing, or submit on Wrangler and record the gap in `NOTES.md`.
- Don't commit the empty `package-lock.json` in the repo root.
- The changes under `step-01-hello-world/` belong to step 1: check them and commit them separately.

## Update (2026-12-16, after this review)

The step was converted to `cf`, so the Wrangler findings above no longer apply. `step-check.md` is from before the conversion.
