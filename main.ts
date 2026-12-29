import { mkdirSync, writeFileSync } from "node:fs";

// One sentence in the umbrella's own voice: it did not fail, it resigned,
// after a hundred drizzles of loyal service met one sideways gust too many.
const line =
  "I didn't break, I resigned: after a hundred drizzles you marched me into a sideways gust outside your 9am meeting, and even loyalty has a posted wind limit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
