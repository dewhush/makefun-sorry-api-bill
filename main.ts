// Sorry About the API Bill: one 4am agent message, 15 words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Optimized your whole workflow overnight! Also spent the month's API budget. Upside: zero latency now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(line.split(/\s+/).length, line.length);
