// Lesson 03 example: send the same prompt to each model tier and compare
// latency and token usage. Copy the current model IDs from the models overview
// (https://platform.claude.com/docs/en/about-claude/models/overview) before running.
import { client } from "../shared/config.mts";

const models = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
const prompt = "Define prompt caching in two sentences.";

for (const model of models) {
  const start = Date.now();
  const response = await client.messages.create({
    model,
    // Recent models think by default and thinking tokens count toward max_tokens,
    // so leave room for both thinking and the answer.
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
  // response.usage is what your bill is based on.
  const { input_tokens, output_tokens } = response.usage;
  console.log(`\n[${model}] ${Date.now() - start}ms in=${input_tokens} out=${output_tokens}`);
  for (const block of response.content) {
    if (block.type === "text") console.log(block.text);
  }
}
