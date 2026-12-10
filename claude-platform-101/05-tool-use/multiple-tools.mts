// Lesson 05 example: give Claude two tools and let it choose which one to use.
// Same agent loop as lesson 04; the new piece is runTool dispatching by name.
import type Anthropic from "@anthropic-ai/sdk";
import { client, MODEL } from "../shared/config.mts";
import { getForecast, getWeather, TRIP_PROMPT } from "./weather-lookups.mts";

// The description is what Claude reads to decide whether to call a tool. Be specific.
const tools: Anthropic.Tool[] = [
  {
    name: "get_weather",
    description: "Get today's current weather for a city.",
    input_schema: {
      type: "object",
      properties: {
        city: { type: "string", description: "The city to check" },
      },
      required: ["city"],
    },
  },
  {
    name: "get_forecast",
    description: "Get the weather forecast for the next few days for a city.",
    input_schema: {
      type: "object",
      properties: {
        city: { type: "string", description: "The city to check" },
      },
      required: ["city"],
    },
  },
];

const messages: Anthropic.MessageParam[] = [{ role: "user", content: TRIP_PROMPT }];

// Adding a third tool = add it to the array and add a case here.
function runTool(name: string, input: { city: string }): string {
  console.log("Tool call:", name, input);
  switch (name) {
    case "get_weather":
      return getWeather(input.city);
    case "get_forecast":
      return getForecast(input.city);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

while (true) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    messages,
    tools,
  });

  if (response.stop_reason !== "tool_use") {
    // Claude is done: this is the final answer.
    for (const block of response.content) {
      if (block.type === "text") console.log(block.text);
    }
    break;
  }

  messages.push({ role: "assistant", content: response.content });

  const toolResults: Anthropic.ToolResultBlockParam[] = response.content
    .filter((block) => block.type === "tool_use")
    .map((block) => ({
      type: "tool_result",
      tool_use_id: block.id,
      content: runTool(block.name, block.input as { city: string }),
    }));

  messages.push({ role: "user", content: toolResults });
}
