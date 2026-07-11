/**
 * Scripted chatbot engine (v1).
 *
 * Architecture note: `getReply` is intentionally async and isolated so
 * v2 can swap this file's body for a call to /api/chat backed by the
 * OpenAI or Anthropic API — the UI, store and message types stay
 * untouched.
 */

export type ReplyKey =
  | "create"
  | "quote"
  | "consulting"
  | "callback"
  | "fallback";

const KEYWORDS: Record<Exclude<ReplyKey, "fallback">, string[]> = {
  create: ["website", "webseite", "erstellen", "create", "seite", "homepage"],
  quote: ["angebot", "preis", "kosten", "quote", "price", "cost", "99", "0 €"],
  consulting: ["beratung", "consult", "frage", "question", "hilfe", "help"],
  callback: ["rückruf", "anruf", "callback", "call", "telefon", "phone"],
};

export async function getReply(input: string): Promise<ReplyKey> {
  const text = input.toLowerCase();
  for (const [key, words] of Object.entries(KEYWORDS)) {
    if (words.some((w) => text.includes(w))) return key as ReplyKey;
  }
  return "fallback";
}
