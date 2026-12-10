// Lesson 04 example: the agent loop written by hand.
// Send messages with tools, run any tool Claude asks for, send the result back,
// and stop when the stop reason is anything other than tool_use.
import type Anthropic from "@anthropic-ai/sdk";
import { client, MODEL } from "../shared/config.mts";

// The tools array tells Claude what is available:
// a name, a description and a JSON schema for the inputs.
const tools: Anthropic.Tool[] = [
  {
    name: "get_weather",
    description: "Get the current weather for a city.",
    input_schema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "The city to get weather for",
        },
      },
      required: ["city"],
    },
  },
];

// runTool is just a hard-coded lookup.
// In a real app this would hit your database, an API, whatever.
function runTool(name: string, input: { city: string }): string {
  if (name === "get_weather") {
    return `Weather in ${input.city}: 95F, sunny`;
  }
  throw new Error(`Unknown tool: ${name}`);
}

const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "What should I wear in Austin today?" },
];

// The agent loop. Each iteration sends messages to Claude
// and acts on the stop reason of the response.
while (true) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    tools,
    messages,
  });

  console.log(`Stop reason: ${response.stop_reason}`);

  if (response.stop_reason === "end_turn") {
    // Claude is done. Print the final text and leave the loop.
    for (const block of response.content) {
      if (block.type === "text") console.log(block.text);
    }
    break;
  } else if (response.stop_reason === "tool_use") {
    // Find the tool_use blocks in the response and run each one.
    const toolResults: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type === "tool_use") {
        const result = runTool(block.name, block.input as { city: string });
        console.log(`Tool call: ${block.name} ${JSON.stringify(block.input)} -> ${result}`);
        toolResults.push({ type: "tool_result", tool_use_id: block.id, content: result });
      }
    }

    // Append the assistant response and our tool results back to messages,
    // then loop again so Claude can answer.
    messages.push({ role: "assistant", content: response.content });
    messages.push({ role: "user", content: toolResults });
  } else {
    // Any other stop reason, like max_tokens or refusal.
    // Nothing in messages changed, so stop here. Looping again
    // would pay for the same request over and over.
    console.log(`Stopped early: ${response.stop_reason}`);
    break;
  }
}
