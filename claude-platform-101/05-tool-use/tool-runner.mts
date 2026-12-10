// Lesson 05 example: the same two-tool demo using the SDK tool runner (beta).
// No while loop, no stop reason switch, no hand-written JSON schemas:
// each tool is a short Zod schema plus a run function.
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { client, MODEL } from "../shared/config.mts";
import { getForecast, getWeather, TRIP_PROMPT } from "./weather-lookups.mts";

// Wrap the same two lookups, each with a short Zod schema.
const weatherTool = betaZodTool({
  name: "get_weather",
  description: "Get today's current weather for a city.",
  inputSchema: z.object({
    city: z.string().describe("The city to check"),
  }),
  run: async ({ city }) => {
    console.log("Tool call: get_weather", { city });
    return getWeather(city);
  },
});

const forecastTool = betaZodTool({
  name: "get_forecast",
  description: "Get the weather forecast for the next few days for a city.",
  inputSchema: z.object({
    city: z.string().describe("The city to check"),
  }),
  run: async ({ city }) => {
    console.log("Tool call: get_forecast", { city });
    return getForecast(city);
  },
});

const runner = client.beta.messages.toolRunner({
  model: MODEL,
  max_tokens: 4096,
  messages: [{ role: "user", content: TRIP_PROMPT }],
  tools: [weatherTool, forecastTool],
});

// Awaiting the runner returns the final assistant message once every
// tool round trip is done.
const finalMessage = await runner;
for (const block of finalMessage.content) {
  if (block.type === "text") console.log(block.text);
}
