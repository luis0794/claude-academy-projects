// Step 3 (extra): a tiny CLI to send any message to Claude.
// Usage: npm run ask -- "What is a token?"
// Optional: --system "instructions" to change Claude's behavior.
import { parseArgs } from "node:util";
import { client, MODEL, getResponseText, printUsage } from "../shared/config.mts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    system: { type: "string", short: "s" },
  },
});

const question = positionals.join(" ").trim();
if (!question) {
  console.error('Usage: npm run ask -- "your question" [--system "instructions"]');
  process.exit(1);
}

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  ...(values.system ? { system: values.system } : {}),
  messages: [{ role: "user", content: question }],
});

console.log(getResponseText(response));
printUsage(response);
