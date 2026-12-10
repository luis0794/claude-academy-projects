// Lesson 12 example: the smallest useful managed agent.
// Anthropic runs the agent loop; we create an agent, an environment and a
// session, send events in and stream events out.
import { client, MODEL } from "../shared/config.mts";

// Step 1: the agent (model, system prompt, toolset). Reusable across sessions.
// agent_toolset bundles Anthropic's file, bash and web tools.
const agent = await client.beta.agents.create({
  name: "Line Counter",
  model: MODEL,
  system: "You are a helpful agent that completes small file tasks.",
  tools: [{ type: "agent_toolset_20260401", default_config: { enabled: true } }],
});

// Step 2: the environment. A cloud sandbox with limited networking:
// only hosts in allowed_hosts are reachable, and this task needs none.
const environment = await client.beta.environments.create({
  name: "line-counter-env",
  config: {
    type: "cloud",
    networking: { type: "limited" },
  },
});

// Step 3: the session, a single run of the agent in that environment.
const session = await client.beta.sessions.create({
  agent: agent.id,
  environment_id: environment.id,
  title: "Count lines demo",
});
console.log(`Session: ${session.id}\n`);

// Step 4: open the event stream FIRST (it only delivers events that happen
// after it opens), then send the kickoff message.
const stream = await client.beta.sessions.events.stream(session.id);

await client.beta.sessions.events.send(session.id, {
  events: [
    {
      type: "user.message",
      content: [
        {
          type: "text",
          text: "Create a file in the temp directory, count its lines, and report back.",
        },
      ],
    },
  ],
});

// Step 5: consume the stream. This demo stops at the first idle event; in your
// app, check event.stop_reason.type (end_turn vs requires_action) first.
for await (const event of stream) {
  if (event.type === "agent.message") {
    for (const block of event.content) {
      if (block.type === "text") process.stdout.write(block.text);
    }
  } else if (event.type === "agent.tool_use") {
    console.log(`\n[tool] ${event.name}`);
  } else if (event.type === "session.status_idle") {
    console.log("\n--- Agent done ---");
    break;
  }
}
