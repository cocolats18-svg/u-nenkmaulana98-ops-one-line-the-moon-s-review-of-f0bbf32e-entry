import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line = `Four billion years pulling your tides, and your thank-you was a flag, a footprint, and a golf ball.`;

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
