// Shared configuration for the lesson examples.
import Anthropic from "@anthropic-ai/sdk";

// Default model: the most recent one when this project was written.
// The course lesson uses "claude-sonnet-5"; override it with CLAUDE_MODEL in .env.local.
export const MODEL = process.env.CLAUDE_MODEL ?? "claude-opus-5-5";

if (!process.env.ANTHROPIC_API_KEY) {
  console.error(
    "Missing ANTHROPIC_API_KEY. Copy .env.example to .env.local and set your API key.",
  );
  process.exit(1);
}

// The SDK reads the key automatically from the ANTHROPIC_API_KEY environment variable.
export const client = new Anthropic();

// The response content is an array of blocks, not a string:
// it can contain text, tool calls, thinking, etc.
// So we loop over the blocks and keep only the "text" ones.
export function getResponseText(response: Anthropic.Message): string {
  const parts: string[] = [];
  for (const block of response.content) {
    if (block.type === "text") {
      parts.push(block.text);
    }
  }
  return parts.join("\n");
}

// Prints useful response metadata besides the text.
export function printUsage(response: Anthropic.Message): void {
  console.log(
    `\n— model: ${response.model} | stop_reason: ${response.stop_reason} | ` +
      `input tokens: ${response.usage.input_tokens}, output tokens: ${response.usage.output_tokens}`,
  );
}
