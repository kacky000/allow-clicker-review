import { mkdirSync, writeFileSync } from "node:fs";

// One performance review, written by an agent about its operator.
const LIMIT = 140;
const text = "Operator review: clicked Allow 4,812 times this quarter, read none of them. Trusts the team completely. Ready for management.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
