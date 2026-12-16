# Bad tool vs good tool: why the good version gets called correctly

The bad tool is `notes` in [`src/bad-tool.ts`](src/bad-tool.ts) (never registered on the live server). The good tools are `create_note`, `list_notes`, `get_note` and `delete_note` in [`src/index.ts`](src/index.ts).

The model never sees our code. It sees only each tool's **name**, **description**, **input schema** and **annotations** from `tools/list`, and it picks a tool and fills in its arguments from those alone.

| What the model sees | Bad: `notes` | Good: `create_note` and friends | Why it matters |
| --- | --- | --- | --- |
| **Name** | `notes`: a noun, says no action | A verb and an object: `create_note`, `delete_note` | Clients like claude.ai search tool names for the user's words ("save a note", "delete that note"), so a name with the action in it gets found and picked. |
| **Description** | None | Says what it does, what it returns, when to use it and which sibling to use instead ("To read a note's full text, use get_note") | The description is the contract. Without one, the model guesses, or skips the tool. |
| **Input schema** | `op` and `data` are free text with no limits or descriptions | `account` (1 to 100 characters), `text` (1 to 2000), `type` (an enum of 4 values), `id` (a UUID), `limit` (1 to 50, default 10), each with `.describe()` | The model has to guess that `op` means `"add"` or `"del"`. "create", "save" and "remove" would all fail. An enum shows the exact allowed values, and bad values are refused before the handler runs. |
| **Granularity** | One tool does add and delete | One tool per action | A separate tool per action gets its own schema and annotations, so the host can treat a read and a delete differently. |
| **Annotations** | None, so the host must assume the worst | `readOnlyHint` on the reads; `destructiveHint` on `delete_note`; `title` on all | The host can run reads without asking and ask the user before a delete. |
| **Result** | `"ok"`, with no ID | A short text summary plus `structuredContent` that matches an `outputSchema`, including the new note's ID | The model can refer to what it just made, and a widget can read fields instead of parsing prose. |
| **Errors** | `throw new Error("ERR_BAD_OP")` | `isError: true` with a next step ("Call list_notes to see the notes and their IDs") | A thrown error is a dead end. A recoverable error lets the model fix its call and try again. |

**In short:** the good version gets called correctly more often because the model can see *when* to use each tool (name and description), *how* to call it (tight schema with enums and limits), *what is safe* (annotations) and *what to do when something goes wrong* (recoverable errors). The bad version leaves every one of those to guesswork.
