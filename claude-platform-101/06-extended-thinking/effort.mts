// Effort levels for adaptive thinking. Effort goes inside output_config,
// not inside the thinking block.
export const EFFORT_LEVELS = ["low", "medium", "high", "xhigh", "max"] as const;
export type Effort = (typeof EFFORT_LEVELS)[number];

export function isEffort(value: string): value is Effort {
  return (EFFORT_LEVELS as readonly string[]).includes(value);
}

const envEffort = process.env.CLAUDE_EFFORT ?? "high";
if (!isEffort(envEffort)) {
  console.error(`Invalid CLAUDE_EFFORT '${envEffort}'. Use one of: ${EFFORT_LEVELS.join(", ")}.`);
  process.exit(1);
}
export const EFFORT: Effort = envEffort;
