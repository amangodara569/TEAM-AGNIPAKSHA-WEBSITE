import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.resolve(process.cwd(), "src/content");
const PLACEHOLDER_RE = /\[[^\]]+\]/g;

// Report remaining bracketed placeholders across src/content/*.ts before launch.
function main() {
  const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".ts"));
  let total = 0;

  for (const file of files) {
    const text = readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const matches = text.match(PLACEHOLDER_RE) ?? [];
    total += matches.length;
    console.log(`${file}: ${matches.length} placeholder(s)`);
  }

  console.log(`Total placeholders in src/content: ${total}`);
  if (process.argv.includes("--strict") && total > 0) {
    process.exit(1);
  }
}

main();
