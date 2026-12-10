// Lesson 10, pattern 2: server-side compaction.
// When a conversation grows past the trigger threshold, the API summarizes the
// older turns into a single block. You opt in with context_management.
//
// This is a small interactive chat: type messages, or "exit" to quit.
import { createInterface } from "node:readline/promises";
import type Anthropic from "@anthropic-ai/sdk";
import { client, MODEL } from "../shared/config.mts";

const messages: Anthropic.Beta.BetaMessageParam[] = [];
const rl = createInterface({ input: process.stdin, output: process.stdout });

// Stop cleanly when the input ends (Ctrl-D or a closed pipe):
// rl.question never resolves after close, so race it against the close event.
let inputClosed = false;
const closed = new Promise<null>((resolve) =>
  rl.once("close", () => {
    inputClosed = true;
    resolve(null);
  }),
);

async function readLine(prompt: string): Promise<string | null> {
  if (inputClosed) return null;
  try {
    const answer = await Promise.race([rl.question(prompt), closed]);
    return answer === null ? null : answer.trim();
  } catch {
    return null; // readline was closed while waiting for input
  }
}

while (true) {
  const input = await readLine("\nYou: ");
  if (input === null || !input || input === "exit") break;
  messages.push({ role: "user", content: input });

  const response = await client.beta.messages.create({
    betas: ["compact-2026-01-12"],
    model: MODEL,
    max_tokens: 4096,
    // The API compacts automatically when the input crosses the trigger threshold.
    context_management: {
      edits: [{ type: "compact_20260112" }],
    },
    messages,
  });

  for (const block of response.content) {
    if (block.type === "compaction") {
      console.log("\n[Older turns were compacted into a summary]");
    } else if (block.type === "text") {
      console.log(`\nClaude: ${block.text}`);
    }
  }
  console.log(`(input tokens: ${response.usage.input_tokens})`);

  // Keep the full response, including any compaction block, in the history.
  messages.push({ role: "assistant", content: response.content });
}

rl.close();
