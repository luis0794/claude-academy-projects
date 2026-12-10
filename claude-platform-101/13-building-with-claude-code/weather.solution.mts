// Lesson 13 reference result: what Claude Code typically produces from weather.mts.
// Pattern: define a tool, hand it to a runner, return the result.
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { client, MODEL } from "../shared/config.mts";

const CITIES = ["Austin", "Denver", "San Francisco"] as const;
type City = (typeof CITIES)[number];

interface Weather {
  temperatureF: number;
  conditions: string;
}

// Hard-coded lookup. A real app would call a weather service.
function getWeather(city: City): Weather {
  const data: Record<City, Weather> = {
    Austin: { temperatureF: 95, conditions: "sunny" },
    Denver: { temperatureF: 34, conditions: "snow flurries" },
    "San Francisco": { temperatureF: 61, conditions: "foggy" },
  };
  return data[city];
}

// The Zod schema parses Claude's input and restricts it to known cities.
const weatherTool = betaZodTool({
  name: "get_weather",
  description: "Get the current temperature (F) and conditions for a supported city.",
  inputSchema: z.object({
    city: z.enum(CITIES).describe("The city to check"),
  }),
  run: async ({ city }) => {
    const weather = getWeather(city);
    console.log(`Tool call: get_weather ${city} -> ${JSON.stringify(weather)}`);
    return JSON.stringify(weather);
  },
});

async function run(question: string): Promise<void> {
  const finalMessage = await client.beta.messages.toolRunner({
    model: MODEL,
    max_tokens: 4096,
    messages: [{ role: "user", content: question }],
    tools: [weatherTool],
  });
  for (const block of finalMessage.content) {
    if (block.type === "text") console.log(block.text);
  }
}

await run(process.argv.slice(2).join(" ") || "Should I pack a jacket for Denver or Austin today?");
