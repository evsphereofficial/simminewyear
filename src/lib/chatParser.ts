export interface ParsedChatMessage {
  id: string;
  sender: "simmi" | "rehan";
  text: string;
  liked?: boolean;
}

export interface ParsedChatThread {
  id: string;
  date: string;
  title: string;
  caption: string;
  messages: ParsedChatMessage[];
}

/**
 * Parses pasted Instagram chat text into structured DM bubbles.
 * Accepts lines formatted like:
 *   simmi: My birthday moon was the new moon
 *   Rehan: Wait really?
 *   simmi: So I added the day we got together [heart]
 */
export function parseInstagramChat(raw: string): ParsedChatMessage[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    const liked = /\[heart\]$/i.test(line);
    const cleaned = line.replace(/\[heart\]$/i, "").trim();
    const match = cleaned.match(/^([^:]{1,24}):\s*(.+)$/);

    if (match) {
      const who = match[1].trim().toLowerCase();
      const sender =
        who === "rehan" || who === "me" || who === "you" ? "rehan" : "simmi";
      return {
        id: `msg-${idx}`,
        sender,
        text: match[2].trim(),
        liked,
      };
    }

    return {
      id: `msg-${idx}`,
      sender: idx % 2 === 0 ? "simmi" : "rehan",
      text: cleaned,
      liked,
    };
  });
}
