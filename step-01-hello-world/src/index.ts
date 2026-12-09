import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// Builds a brand-new MCP server for ONE request. The handler below calls this
// on every request, so nothing from one request can leak into another.
function createServer(): McpServer {
  const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

  server.registerTool(
    "greet",
    {
      description:
        "Greet a person by name with a short, friendly welcome to Stockroom. Use this when the user asks to say hello to someone.",
      inputSchema: z.object({
        name: z.string().trim().min(1).max(100).describe("The name of the person to greet, e.g. \"Zahida\""),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}! Welcome to Stockroom.` }],
    }),
  );

  server.registerTool(
    "get_time",
    {
      description:
        "Get the current date and time. Use this when the user asks what time or date it is, optionally in a specific place's timezone.",
      inputSchema: z.object({
        timezone: z
          .string()
          .max(64)
          .optional()
          .describe("An IANA timezone name such as \"Asia/Karachi\" or \"Europe/London\". Defaults to UTC."),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ timezone }) => {
      const zone = timezone ?? "UTC";
      try {
        const time = new Intl.DateTimeFormat("en-GB", {
          timeZone: zone,
          dateStyle: "full",
          timeStyle: "long",
        }).format(new Date());
        return { content: [{ type: "text", text: `The time in ${zone} is ${time}.` }] };
      } catch {
        // A clear, recoverable error: the model can retry with a valid name.
        return {
          isError: true,
          content: [
            { type: "text", text: `"${zone}" is not a valid IANA timezone. Try a name like "Asia/Karachi".` },
          ],
        };
      }
    },
  );

  return server;
}

// Created once when the Worker starts. It holds no request data, only the
// factory it calls for each request. It serves the default route, /mcp.
const mcpHandler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return mcpHandler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
