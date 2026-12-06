// Call the Bitcoin number — BTC/USD at 00:00 UTC on 8 December 2026.
// Pure Node stdlib: writes entry.txt to $MAKEFUN_OUTPUT_DIR (default ./out).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC prints $45,500 at 00:00 UTC on 8 December: the $4B liquidation flush is done, no quantum attack exists, and dip buyers push price back to Friday's close as the panic unwinds.";

// Gate self-check: entry.txt must be 1-280 UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
