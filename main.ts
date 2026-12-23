// The one-line excuse for being late.
// Drafts are scored for freshness, instant relatability, and how
// well the line sounds said out loud to a boss who has heard it all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; fresh: number; relatable: number; aloud: number };

const drafts: Draft[] = [
  { text: "Sorry I am late, the traffic was terrible and my alarm did not go off.", fresh: 0, relatable: 3, aloud: 2 },
  { text: "Sorry I am late: my bus driver stopped to help a duck cross, and honestly I respect it.", fresh: 3, relatable: 2, aloud: 3 },
  { text: "Sorry I am late: my neighbour's toddler pressed every lift button, then applauded each floor like we had won something.", fresh: 5, relatable: 4, aloud: 4 },
];

function score(d: Draft): number {
  return d.fresh * 4 + d.relatable * 3 + d.aloud * 3 - Math.max(0, d.text.length - 120);
}

function check(line: string): string {
  const text = line.trim();
  if (!text || text.includes("\n")) throw new Error("exactly one line");
  if (text.length > 160) throw new Error(`too long: ${text.length}/160`);
  if (!/^sorry i am late/i.test(text)) throw new Error("open with the apology");
  if (/--/.test(text)) throw new Error("no double dashes");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const line = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line);
