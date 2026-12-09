// Copy the F1-Predictor export into data/.
// Usage: node scripts/sync-data.mjs <path to an F1-Predictor checkout>
// Reads <checkout>/site/f1/ (index, seasons, races) and <checkout>/site/f1-predictions.json.
import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/sync-data.mjs <F1-Predictor checkout>");
  process.exit(2);
}
const archive = join(src, "site", "f1");
const live = join(src, "site", "f1-predictions.json");
if (!existsSync(join(archive, "index.json")) || !existsSync(live)) {
  console.error("no export found under " + join(src, "site"));
  process.exit(1);
}
rmSync("data/f1", { recursive: true, force: true });
cpSync(archive, "data/f1", { recursive: true });
cpSync(live, "data/live.json");
console.log("data/ updated from " + src);
