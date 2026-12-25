import "server-only";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

export type SarvamProductName =
  | "saaras:v4"
  | "bulbul:v4-flash"
  | "bulbul:v3"
  | "sarvam-105b"
  | "doc-ai:parse";

export interface CostLogEntry {
  timestamp: string;
  product: SarvamProductName;
  units: number;
  unitType: "seconds" | "characters" | "tokens" | "pages";
  estimatedInr: number;
  mock: boolean;
}

/**
 * Logs ONLY product name, units used, and estimated INR cost.
 * Never logs document text, audio, prompts, or personal details.
 *
 * - Always writes structured JSON to stdout.
 * - Also appends to `logs/cost-log.jsonl` ONLY when NODE_ENV !== "production"
 *   (Vercel's production filesystem is ephemeral).
 */
export async function recordCostLog(
  entry: Omit<CostLogEntry, "timestamp">
): Promise<void> {
  const safeEntry: CostLogEntry = {
    timestamp: new Date().toISOString(),
    product: entry.product,
    units: Number(entry.units.toFixed(4)),
    unitType: entry.unitType,
    estimatedInr: Number(entry.estimatedInr.toFixed(6)),
    mock: entry.mock,
  };

  const line = JSON.stringify({ event: "sarvam_cost", ...safeEntry });
  console.log(line);

  if (process.env.NODE_ENV !== "production") {
    try {
      const logDir = path.join(process.cwd(), "logs");
      await mkdir(logDir, { recursive: true });
      await appendFile(path.join(logDir, "cost-log.jsonl"), `${line}\n`, "utf8");
    } catch {
      // Never fail a request if local dev log file cannot be written.
    }
  }
}
