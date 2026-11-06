// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U08-measuring-length.md (outcome AB-G2-2M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A mat is tiled with clips, end to end, no gaps. It takes 11 clips. How long is the mat?",
    answer: "11 clips", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A board starts at 0 on a ruler. It ends at the 17 mark. How long is the board?",
    answer: "17 cm", accept: ["17"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "For the same length, a bigger unit needs ___ copies.",
    choices: ["more", "fewer", "the same number of", "exactly 2"], answer: "fewer",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is about 10 fingernail widths long. About how long is the ribbon, in centimetres?",
    answer: "About 10 cm", accept: ["10 cm", "10"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Sue's rope is 14 cm long. Ali's rope is 9 cm long. How much longer is Sue's rope?",
    answer: "5 cm", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A path is 4 horse steps long. The same path is 8 pony steps long. Which step is the bigger unit?",
    answer: "The horse steps", accept: ["horse steps"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is about 1 centimetre?",
    choices: ["The height of a door", "The width of a paper clip", "The length of a skipping rope", "Your whole arm"], answer: "The width of a paper clip",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben measures a pencil with a ruler. He starts at the 1 mark. The pencil ends at the 10 mark. Ben says the pencil is 10 cm long. Why is Ben wrong?",
    choices: ["He started at 1, not at 0 — the pencil covers 10 - 1 = 9 cm", "Ben is right — the end mark is the length", "Rulers cannot measure pencils"], answer: "He started at 1, not at 0 — the pencil covers 10 - 1 = 9 cm",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "You guess a stick is about 15 cm long. You measure it: 13 cm. Was your guess close? Tell why.",
    answer: "Yes. The gap is 15 - 13 = 2 cm, and within 2 counts as close.", accept: ["Yes - gap of 2 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A straw is tiled with little clips: 12 clips. The same straw is tiled with big clips: 6 clips. (a) Which clip is the smaller unit? (b) Why do the counts differ?",
    answer: "(a) The little clips. (b) The straw never changed; little clips are smaller units, so more copies are needed to cover the same length.", accept: ["The little clips; the straw never changed - smaller units need more copies", "Little clips; smaller units need more copies", "Little clips. The straw never changed", "The little clips; same straw"],
    hints: ["", "", ""],
  },
];
