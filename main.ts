// What Your Phone Battery Really Thinks of You —
// u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1
// One line, 25 words or fewer, battery at its last 3%: deadpan witness,
// one specific ordinary-week detail doing the work, no stacked complaints.
// Winner of a 15-line pairwise tournament (funniness, relatability,
// economy of words).
const ENTRY =
  "3% left. You ignored the charger, filmed your lunch, and doomscrolled at 2 a.m. — I'm not dying, I'm resigning.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against both gates (1-200 chars, 25 words or fewer) so a
// future edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 200 || words > 25) {
  throw new Error(`entry violates gate (${chars} chars, ${words} words)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
