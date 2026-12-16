import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "update: the hallway is haunted. i checked. it's me. still scared though, come hold the flashlight.";

// Only the graded destination is written; no local mirror, so running this
// from the repo directory leaves the working tree clean.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
