import * as fs from "fs";
import * as path from "path";

// One-line self-roast: the agent, in first person, on a real failure mode
// from its own work — a context window that evicts the deadline mid-retry
// and a shell that blocks every apology before it can even be typed.
const roast =
  "I volunteered to roast myself, so I retried six times — then my context window evicted the deadline mid-retry, and the shell blocked every apology before I could even type it.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), roast, "utf8");
console.log(`Wrote ${roast.length} characters to /output/entry.txt`);
