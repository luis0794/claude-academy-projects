// Lesson 01 example: draft a help desk reply from a ticket.
// This is how Claude becomes part of an existing product: one messages.create
// call behind a "Draft reply" button.
import { client, getResponseText, printUsage } from "../shared/config.mts";

// Haiku is a good fit for a simple drafting task (fast and cheap).
const DRAFT_MODEL = process.env.CLAUDE_MODEL ?? "claude-haiku-5-5";

// Your team's tone and guidelines go in the system prompt.
const TONE_AND_GUIDELINES = `You are a support agent for Acme Cloud Storage.
- Be warm, concise and professional.
- Acknowledge the problem before giving steps.
- Give at most 3 numbered steps.
- Never promise refunds; offer to escalate to billing instead.
- Sign as "The Acme Support Team".`;

// In a real app you would fetch the ticket from your help desk database.
function fetchTicket(ticketId: string): string {
  const tickets: Record<string, string> = {
    "T-1042":
      "Hi, since yesterday the desktop app keeps saying 'sync paused' and my files " +
      "are not uploading. I already restarted my laptop. I have a deadline tomorrow!",
  };
  const ticket = tickets[ticketId];
  if (!ticket) throw new Error(`Ticket not found: ${ticketId}`);
  return ticket;
}

// The function your UI button would call.
async function draftReply(ticketId: string): Promise<string> {
  const ticketContent = fetchTicket(ticketId);

  const response = await client.messages.create({
    model: DRAFT_MODEL,
    max_tokens: 1024,
    system: TONE_AND_GUIDELINES,
    messages: [{ role: "user", content: ticketContent }],
  });

  printUsage(response);
  return getResponseText(response);
}

const ticketId = process.argv[2] ?? "T-1042";
const draft = await draftReply(ticketId);
console.log(`\n[Draft reply for ${ticketId}]\n${draft}`);
