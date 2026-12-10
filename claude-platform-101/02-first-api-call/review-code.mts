// Step 2: the real example from the lesson, reviewing buggy code.
// A system prompt defines Claude's personality.
import { client, MODEL, getResponseText, printUsage } from "../shared/config.mts";

const buggyCode = `
function add(a, b) {
  return a - b;
}
`;

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  system: "You are a terse senior code reviewer. Give feedback in one paragraph.",
  messages: [{ role: "user", content: `Review this code:\n${buggyCode}` }],
});

console.log(getResponseText(response));
printUsage(response);
