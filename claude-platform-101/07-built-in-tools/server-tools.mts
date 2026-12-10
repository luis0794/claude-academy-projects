// Lesson 07 example: two server tools in one file.
// Anthropic runs these tools on its infrastructure, so there is no agent loop:
// the tool result comes back inside the same response.
import { client, MODEL } from "../shared/config.mts";

// Call 1: web search. Anthropic runs the search server-side.
const searchResponse = await client.messages.create({
  model: MODEL,
  max_tokens: 4096,
  tools: [{ type: "web_search_20260209", name: "web_search" }],
  messages: [
    {
      role: "user",
      content: "What is Anthropic's latest model release? Answer in one sentence.",
    },
  ],
});

console.log("=== Web search ===");
for (const block of searchResponse.content) {
  if (block.type === "server_tool_use") {
    console.log(`Tool call: ${block.name} — ${JSON.stringify(block.input)}`);
  } else if (block.type === "text") {
    process.stdout.write(block.text);
  }
}

// Call 2: code execution. Claude writes and runs Python in a sandbox.
const codeResponse = await client.messages.create({
  model: MODEL,
  max_tokens: 4096,
  tools: [{ type: "code_execution_20260120", name: "code_execution" }],
  messages: [
    {
      role: "user",
      content: "Calculate the mean and standard deviation of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]",
    },
  ],
});

console.log("\n\n=== Code execution ===");
for (const block of codeResponse.content) {
  if (block.type === "server_tool_use") {
    console.log(`Tool call: ${block.name} — ${JSON.stringify(block.input)}`);
  } else if (block.type === "bash_code_execution_tool_result") {
    if (block.content.type === "bash_code_execution_result") {
      console.log(`stdout: ${block.content.stdout}`);
    }
  } else if (block.type === "text") {
    console.log(block.text);
  }
}
