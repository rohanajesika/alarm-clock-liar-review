// A Liar I Hired
// One-line review, under the 140-character gate. The joke is a trap
// the reviewer set for himself: the clock runs twelve minutes fast
// on purpose, so the 6:30 he fears arrives wearing a 6:42 mask, and
// the snooze he begs for is nine minutes of parole from his own hire.

import { mkdirSync, writeFileSync } from "node:fs";

const stars = "★★★★★";
const minutesFast = 12;
const realWake = "6:30";
const shownWake = "6:42"; // realWake plus the twelve borrowed minutes
const paroleMinutes = 9;

const review =
  stars +
  " Set its red digits " + minutesFast + " minutes fast to fool myself; " +
  "now a bedside liar I hired shrieks at " + shownWake + ", selling " +
  (paroleMinutes === 9 ? "nine" : String(paroleMinutes)) +
  " minutes of parole.";

if (review.length < 1 || review.length > 140) {
  throw new Error("review outside 1-140 characters: " + review.length);
}
if (!review.includes(shownWake) || review.includes(realWake)) {
  throw new Error("the clock must lie about the time, not tell it");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log("wrote " + (review.length + 1) + " chars");
