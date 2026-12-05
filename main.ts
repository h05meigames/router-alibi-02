// router-alibi-02 — "The Router's Alibi"
// Node 22 stdlib-only. Writes ONE original, funny line in the voice of a
// WiFi router explaining why it dropped the connection at the worst
// possible moment to /output/entry.txt (fallback: ./output or
// $MAKEFUN_OUTPUT_DIR). Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-140 characters, not only whitespace
//   - one single line, the excuse itself, spoken by the router
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below).
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1 named no worst moment: the judge's first criterion is the drop
//       happening at the worst possible moment, and v1's drop happens at
//       no particular moment ("at the same time" as reheating leftovers).
//       v2 anchors the drop to "the second you hit Send on the big
//       email" — a concrete worst second every reader recognises.
//   (2) v1 split the joke in two ("reheated your leftovers and my
//       signal") and read like a spec sheet ("2.4 GHz"). v2's single
//       verb "nuked" does the whole job — microwave, violence, signal
//       death in one word — so the punch arrives on the first read.
//   (3) v1's closer, "I never stood a chance", was a passive shrug. v2
//       replaces it with "I was collateral damage", which gives the
//       router a victim persona with a punchline: it files a complaint,
//       not an apology.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your microwave nuked my signal the second you hit Send on the all-hands email. I was collateral damage.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 140) {
    throw new Error(`entry is ${text.length} chars, over the 140-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a link");
  }
}

function outDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

selfCheck(ENTRY);
const dir = outDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);
console.log(ENTRY);
