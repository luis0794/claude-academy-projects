// Lesson 09 example: connect Claude to a third-party MCP server (Linear).
// We never write a tool schema: Claude introspects the server and discovers its tools.
//
// Usage:
//   npm run 09:mcp                -> all Linear tools enabled
//   npm run 09:mcp -- --read-only -> only list_issues and get_issue
//   npm run 09:mcp -- "List my 5 most recent issues" --read-only
import type Anthropic from "@anthropic-ai/sdk";
import { client, MODEL } from "../shared/config.mts";

const token = process.env.LINEAR_MCP_TOKEN;
if (!token) {
  console.error(
    "Missing LINEAR_MCP_TOKEN. Create a personal API key in Linear (Read permission only) " +
      "and add it to .env.local.",
  );
  process.exit(1);
}

const args = process.argv.slice(2);
const readOnly = args.includes("--read-only");
const prompt = args.filter((arg) => arg !== "--read-only").join(" ") || "What tools do you have available?";

// Disable everything by default and enable only the tools you want.
// Leave the server prefix (linear_) out of configs: unknown names are ignored silently.
const readOnlyConfig = {
  default_config: { enabled: false },
  configs: {
    list_issues: { enabled: true },
    get_issue: { enabled: true },
  },
};

const toolset: Anthropic.Beta.BetaMCPToolset = {
  type: "mcp_toolset",
  mcp_server_name: "linear",
  ...(readOnly ? readOnlyConfig : {}),
};

const response = await client.beta.messages.create({
  model: MODEL,
  max_tokens: 4096,
  messages: [{ role: "user", content: prompt }],
  // The connection: type, URL, a name to refer to it and an optional auth token.
  mcp_servers: [
    {
      type: "url",
      url: "https://mcp.linear.app/mcp",
      name: "linear",
      authorization_token: token,
    },
  ],
  // Which tools from that server Claude may use (all of them by default).
  tools: [toolset],
  // The MCP connector is in beta.
  betas: ["mcp-client-2025-11-20"],
});

for (const block of response.content) {
  if (block.type === "mcp_tool_use") {
    console.log(`MCP tool call: ${block.server_name}.${block.name} ${JSON.stringify(block.input)}`);
  } else if (block.type === "text") {
    console.log(block.text);
  }
}
console.log(`\nStop reason: ${response.stop_reason}${readOnly ? " (read-only)" : ""}`);
