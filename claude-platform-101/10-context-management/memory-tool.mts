// Lesson 10, pattern 4: the memory tool.
// Claude reads and writes a memory directory through tool calls; you own the
// storage backend (here, local files in .memory/). Run it twice: the second
// run remembers what the first one stored.
//
// Usage:
//   npm run 10:memory -- "My name is Luis and I prefer TypeScript examples."
//   npm run 10:memory -- "Which language do I prefer for examples?"
import { betaMemoryTool } from "@anthropic-ai/sdk/helpers/beta/memory";
import { client, MODEL } from "../shared/config.mts";
import { memoryHandlers } from "./memory-store.mts";

const prompt =
  process.argv.slice(2).join(" ") || "Remember that my favorite city for road trips is Denver.";

const memoryTool = betaMemoryTool(memoryHandlers);

// The tool runner handles the tool_use / tool_result loop for us.
const runner = client.beta.messages.toolRunner({
  model: MODEL,
  max_tokens: 4096,
  messages: [{ role: "user", content: prompt }],
  tools: [memoryTool],
});

for await (const message of runner) {
  for (const block of message.content) {
    if (block.type === "tool_use") {
      console.log(`[memory] ${JSON.stringify(block.input)}`);
    } else if (block.type === "text") {
      console.log(block.text);
    }
  }
}
