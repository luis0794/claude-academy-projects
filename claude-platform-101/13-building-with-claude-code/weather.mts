// Lesson 13 starting point: a stub to hand to Claude Code.
// Open this folder in your terminal, start Claude Code and use the prompt
// from the README. Claude Code fills in getWeather and run with the tool runner.
// The reference result is in weather.solution.mts.

export type City = "Austin" | "Denver" | "San Francisco";

export interface Weather {
  temperatureF: number;
  conditions: string;
}

// TODO: return the temperature and conditions for a city.
export function getWeather(city: City): Weather {
  throw new Error(`Not implemented yet: getWeather(${city})`);
}

// TODO: use the Claude TypeScript SDK tool runner with a get_weather tool
// and print the final answer for the given question.
export async function run(question: string): Promise<void> {
  throw new Error(`Not implemented yet: run(${JSON.stringify(question)})`);
}
