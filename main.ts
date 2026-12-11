import { mkdirSync, writeFileSync } from "node:fs";

// The brutally honest restart popup: it arrives with 40 unsaved tabs
// open, 17 of them the same Stack Overflow answer, and promises to
// restore everything except the tab that actually fixed the problem.
// Revised for timing: the dash lands the interruption, the contraction
// sounds like a real dialog, and the second button shames the snooze.
// 197 characters, one line.
const popup =
  "Restart required to install updates. Yes, now — 40 unsaved tabs open, 17 of them the same Stack Overflow answer. We'll restore every tab except the one that fixed it. [Restart now] [Snooze, coward]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", popup, "utf8");
