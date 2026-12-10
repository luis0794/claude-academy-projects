// Extra: run the same multi-step question at several effort levels and compare
// output tokens and latency, to see what thinking costs and when it pays off.
//
// Usage:
//   npm run 06:effort                         -> low and high
//   npm run 06:effort -- low medium high max  -> any levels you want
import { client, MODEL } from "../shared/config.mts";
import { EFFORT_LEVELS, isEffort } from "./effort.mts";

const QUESTION =
  "A train leaves at 9:40 and travels 210 km at 84 km/h, then waits 25 minutes, " +
  "then travels 96 km at 64 km/h. At what time does it arrive? " +
  "Answer with the time and one line of justification.";

const args = process.argv.slice(2);
const levels = args.length ? args : ["low", "high"];
const invalid = levels.filter((level) => !isEffort(level));
if (invalid.length) {
  console.error(`Invalid effort level(s): ${invalid.join(", ")}. Use: ${EFFORT_LEVELS.join(", ")}.`);
  process.exit(1);
}

for (const effort of levels.filter(isEffort)) {
  const start = Date.now();
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 16000,
    thinking: { type: "adaptive", display: "summarized" },
    output_config: { effort },
    messages: [{ role: "user", content: QUESTION }],
  });
  const elapsed = (Date.now() - start) / 1000;

  const thinkingBlocks = response.content.filter((block) => block.type === "thinking");
  const answer = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

  console.log(`\n=== effort: ${effort} ===`);
  console.log(`Thinking blocks: ${thinkingBlocks.length}`);
  console.log(`Answer: ${answer.trim()}`);
  console.log(
    `Output tokens: ${response.usage.output_tokens} | Latency: ${elapsed.toFixed(1)}s | ` +
      `Stop reason: ${response.stop_reason}`,
  );
}
