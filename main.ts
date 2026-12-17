import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Brother swore I could jump that ditch on a scooter — I couldn't, and the ditch kept my front tooth as rent.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
