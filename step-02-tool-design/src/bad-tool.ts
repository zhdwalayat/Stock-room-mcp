import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// ⚠️ A DELIBERATELY BAD tool, for the step 2 comparison only (see
// tool-design-comparison.md). index.ts never calls this function, so this
// tool is never offered to a model. Compare it with create_note in index.ts.
//
// What's wrong with it:
// - Vague name: "notes" doesn't say whether it lists, reads, saves or deletes.
// - No description: the model has nothing to tell it when to call the tool.
// - Loose schema: one free-text "data" field and a free-text "op", with no
//   enum, no limits and no .describe(), so the model has to guess.
// - Adds and deletes share one tool, so it can't carry honest annotations.
// - Errors are thrown, so the model gets an opaque failure.
export function registerBadNotesTool(server: McpServer, notes: KVNamespace): void {
  server.registerTool(
    "notes",
    {
      inputSchema: z.object({ op: z.string(), data: z.string().optional() }),
    },
    async ({ op, data }) => {
      if (op === "add") {
        await notes.put(`note:${crypto.randomUUID()}`, data ?? "");
        return { content: [{ type: "text", text: "ok" }] };
      }
      if (op === "del") {
        await notes.delete(`note:${data}`);
        return { content: [{ type: "text", text: "ok" }] };
      }
      throw new Error("ERR_BAD_OP");
    },
  );
}
