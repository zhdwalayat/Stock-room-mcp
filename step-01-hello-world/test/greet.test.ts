import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

// Stateless Streamable HTTP: each call is one self-contained POST to /mcp.
async function callTool(name: string, args: Record<string, unknown>, id: number) {
  const response = await exports.default.fetch("http://example.com/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });
  const text = await response.text();
  // The reply may be plain JSON or a single SSE "data:" event.
  const json = text.startsWith("{") ? text : text.split("\n").find((l) => l.startsWith("data:"))!.slice(5);
  return JSON.parse(json);
}

describe("greet", () => {
  it("answers 20 concurrent calls, each with its own name", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `Person${i}`);
    const results = await Promise.all(names.map((n, i) => callTool("greet", { name: n }, i + 1)));
    results.forEach((result, i) => {
      expect(result.result.content[0].text).toBe(`Hello, ${names[i]}! Welcome to Stockroom.`);
    });
  });
});

describe("get_time", () => {
  it("returns a recoverable error for an invalid timezone", async () => {
    const result = await callTool("get_time", { timezone: "Not/AZone" }, 1);
    expect(result.result.isError).toBe(true);
  });
});
