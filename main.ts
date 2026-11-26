import { writeFileSync, mkdirSync } from "node:fs";

// Haunted server room door sign: one line, deadpan, no filler.
// The ghost is a pest-control problem now — it eats backups, not people.
const entry = "DO NOT FEED THE GHOST. IT ATE LAST NIGHT'S BACKUP.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
