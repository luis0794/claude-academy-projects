// Lesson 06 example: an agent loop with a fake weather tool and adaptive thinking.
// Claude plans a road trip out of San Francisco with two stops, weighing
// weather and drive time. That trade-off is where thinking earns its place.
import type Anthropic from "@anthropic-ai/sdk";
import { client, MODEL } from "../shared/config.mts";
import { EFFORT } from "./effort.mts";

const weatherTool: Anthropic.Tool = {
  name: "get_weather",
  description: "Get the current weather for a city.",
  input_schema: {
    type: "object",
    properties: {
      city: { type: "string", description: "City name" },
    },
    required: ["city"],
  },
};

const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]!;
const randomInt = (min: number, max: number): number =>
  min + Math.floor(Math.random() * (max - min + 1));

const messages: Anthropic.MessageParam[] = [
  {
    role: "user",
    content:
      "Plan a road trip out of San Francisco with two stops, weighing weather and drive time.",
  },
];

while (true) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 16000,
    // Adaptive thinking: Claude decides when and how much to think.
    // "summarized" returns a summary of the reasoning in the response.
    thinking: { type: "adaptive", display: "summarized" },
    // Thinking depth: low | medium | high (default) | xhigh | max
    output_config: { effort: EFFORT },
    tools: [weatherTool],
    messages,
  });

  for (const block of response.content) {
    if (block.type === "thinking") {
      console.log(`\n[Thinking]\n${block.thinking}`);
    } else if (block.type === "text") {
      console.log(`\n[Answer]\n${block.text}`);
    }
  }

  console.log(`\nStop reason: ${response.stop_reason}`);
  if (response.stop_reason !== "tool_use") break;

  const toolResults: Anthropic.ToolResultBlockParam[] = [];
  for (const block of response.content) {
    if (block.type === "tool_use") {
      // Fake weather. A real app would call a weather service.
      const result = `${randomInt(55, 85)}F, ${pick(["sunny", "cloudy", "foggy", "rainy"])}`;
      console.log(`Tool call: ${block.name} ${JSON.stringify(block.input)} -> ${result}`);
      toolResults.push({ type: "tool_result", tool_use_id: block.id, content: result });
    }
  }

  // Send Claude's response back unchanged, including the thinking blocks.
  messages.push({ role: "assistant", content: response.content });
  messages.push({ role: "user", content: toolResults });
}
