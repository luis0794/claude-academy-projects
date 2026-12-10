// Lesson 08 example: package a procedure as a Skill and attach it to a request.
//
// First run: uploads ./status-report-skill and prints its ID.
// Save that ID as STATUS_REPORT_SKILL_ID in .env.local so later runs reuse it
// (you only need to upload a Skill once).
import { createReadStream } from "node:fs";
import path from "node:path";
import { toFile } from "@anthropic-ai/sdk";
import { client, MODEL, getResponseText } from "../shared/config.mts";

const SKILL_DIR = path.join(import.meta.dirname, "status-report-skill");

async function uploadSkill(): Promise<string> {
  // Every file must live under the same top-level folder, with SKILL.md at its root.
  const skillFile = await toFile(
    createReadStream(path.join(SKILL_DIR, "SKILL.md")),
    "status-report-skill/SKILL.md",
  );
  const skill = await client.skills.create({
    display_name: "Status Report Generator",
    files: [skillFile],
  });
  console.log(`Uploaded skill: ${skill.id}`);
  console.log("Add it to .env.local as STATUS_REPORT_SKILL_ID to skip the upload next time.\n");
  return skill.id;
}

const skillId = process.env.STATUS_REPORT_SKILL_ID ?? (await uploadSkill());

const activityLog = `09:12 Refactored proposal sidebar
10:45 Kickoff meeting with Riverside Pavilion stakeholders
14:02 Added fact-check route
15:30 Waiting on legal review of MSA`;

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 4096,
  // Skills are attached through the container config. It is a list,
  // so you can layer several Skills in one call.
  container: {
    skills: [{ type: "custom", skill_id: skillId, version: "latest" }],
  },
  // Required: on the API, Skills run inside the code execution container.
  tools: [{ type: "code_execution_20250825", name: "code_execution" }],
  messages: [
    {
      role: "user",
      content: `Generate the daily status report from this activity log:\n\n${activityLog}`,
    },
  ],
});

console.log(getResponseText(response));
console.log(`\nStop reason: ${response.stop_reason}`);
