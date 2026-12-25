export interface ReplyShape {
  length: number;
  startsWithBrace: boolean;
  startsWithFence: boolean;
  parseResult: "ok" | "unreadable_reply";
}

export type ParseJsonReplyResult<T> =
  | { ok: true; value: T; shape: ReplyShape }
  | { ok: false; errorType: "unreadable_reply"; shape: ReplyShape };

export class SarvamReplyError extends Error {
  readonly errorType: "unreadable_reply";

  constructor(errorType: "unreadable_reply" = "unreadable_reply") {
    super("Could not read assistant reply.");
    this.name = "SarvamReplyError";
    this.errorType = errorType;
  }
}

function stripCodeFences(input: string): string {
  const trimmed = input.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    return fenceMatch[1].trim();
  }
  return trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
}

/**
 * Extracts the first complete balanced `{ ... }` JSON object block from text,
 * ignoring braces that appear inside quoted strings.
 */
function extractFirstJsonObject(input: string): string | null {
  const start = input.indexOf("{");
  if (start === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < input.length; i += 1) {
    const ch = input[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0) {
        return input.slice(start, i + 1);
      }
    }
  }

  return null;
}

export function isValidAgentTaskPlan(value: unknown): value is {
  understood: string;
  steps: string[];
  suggestedDueText: string;
  confirmationPrompt: string;
} {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  if (typeof v.understood !== "string" || !v.understood.trim()) return false;
  if (typeof v.suggestedDueText !== "string" || !v.suggestedDueText.trim()) return false;
  if (typeof v.confirmationPrompt !== "string" || !v.confirmationPrompt.trim()) return false;
  if (
    !Array.isArray(v.steps) ||
    v.steps.length === 0 ||
    !v.steps.every((s) => typeof s === "string" && s.trim().length > 0)
  ) {
    return false;
  }
  return true;
}

export function parseJsonReply<T>(raw: string): ParseJsonReplyResult<T> {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  const baseShape = {
    length: trimmed.length,
    startsWithBrace: trimmed.startsWith("{"),
    startsWithFence: trimmed.startsWith("```"),
  };

  if (!trimmed) {
    return {
      ok: false,
      errorType: "unreadable_reply",
      shape: { ...baseShape, parseResult: "unreadable_reply" },
    };
  }

  const stripped = stripCodeFences(trimmed);
  const candidates = [stripped];
  const extracted = extractFirstJsonObject(stripped);
  if (extracted && extracted !== stripped) {
    candidates.push(extracted);
  }

  for (const candidate of candidates) {
    try {
      const value = JSON.parse(candidate) as T;
      if (value !== null && typeof value === "object") {
        return {
          ok: true,
          value,
          shape: { ...baseShape, parseResult: "ok" },
        };
      }
    } catch {
      // Try next candidate block.
    }
  }

  return {
    ok: false,
    errorType: "unreadable_reply",
    shape: { ...baseShape, parseResult: "unreadable_reply" },
  };
}
