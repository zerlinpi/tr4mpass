// Read only a user-supplied JSON report from standard input, with a byte limit.
import { readSync } from "node:fs";
import { parseReport } from "./report.mjs";

try {
  const limit = 4096;
  const buffer = Buffer.alloc(limit + 1);
  let total = 0;
  while (total < buffer.length) {
    const count = readSync(0, buffer, total, buffer.length - total, null);
    if (count === 0) break;
    total += count;
  }
  if (total > limit) throw new Error("Invalid or oversized report.");
  const raw = new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, total));
  process.stdout.write(JSON.stringify(parseReport(raw), null, 2) + "\n");
} catch {
  // Never echo input, account details or raw parser exceptions.
  process.stderr.write("Invalid report. See learning/README.md for the allowed schema.\n");
  process.exitCode = 2;
}
