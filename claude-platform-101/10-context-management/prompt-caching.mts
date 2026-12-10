// Lesson 10, pattern 3: prompt caching.
// Mark the stable parts of a request (system prompt, tool definitions, long documents)
// with cache_control and reuse them across calls at a fraction of the cost.
// Run it and compare the usage of both calls: the second one reads from the cache.
import { client, MODEL, getResponseText } from "../shared/config.mts";

// A long, stable system prompt. Caching needs a minimum prompt length,
// so we build a few thousand tokens of "guidelines".
const guidelines = Array.from(
  { length: 120 },
  (_, i) =>
    `Rule ${i + 1}: When reviewing a structural report, check that section ${i + 1} ` +
    "cites the applicable building code, states the load assumptions, and lists any deviations.",
).join("\n");

const SYSTEM_PROMPT = `You are a compliance review assistant.\n\n${guidelines}`;

async function ask(question: string): Promise<void> {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        // Everything up to and including this block is cached.
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [{ role: "user", content: question }],
  });

  const { input_tokens, output_tokens, cache_creation_input_tokens, cache_read_input_tokens } =
    response.usage;
  console.log(`\nQ: ${question}`);
  console.log(`A: ${getResponseText(response).trim()}`);
  console.log(
    `usage -> input: ${input_tokens}, cache write: ${cache_creation_input_tokens ?? 0}, ` +
      `cache read: ${cache_read_input_tokens ?? 0}, output: ${output_tokens}`,
  );
}

await ask("In one sentence: what do you check in section 3?");
await ask("In one sentence: what do you check in section 42?");
