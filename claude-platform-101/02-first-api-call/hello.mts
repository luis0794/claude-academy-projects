// Step 1: the most basic call possible.
// messages.create needs three things: model, max_tokens and messages.
import { client, MODEL, getResponseText, printUsage } from "../shared/config.mts";

const msg = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  messages: [
    {
      role: "user",
      content: "Hello, Claude",
    },
  ],
});

console.log(getResponseText(msg));
printUsage(msg);
