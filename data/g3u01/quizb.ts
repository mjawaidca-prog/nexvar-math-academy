// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U01-place-value.md (outcome AB-G3-3N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 47,825, which place is the digit 7 in?",
    answer: "The thousands place", accept: ["thousands place", "thousands"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 82,406 in expanded form.",
    answer: "80,000 + 2,000 + 400 + 6", accept: ["80000 + 2000 + 400 + 6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 5 with a value of 500?",
    choices: ["15,207", "50,314", "62,530", "71,052"], answer: "62,530",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Round 73,284 to the nearest thousand.",
    answer: "73,000", accept: ["73000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A fair had 61,730 visitors. About how many visitors is that, rounded to the nearest ten-thousand?",
    answer: "About 60,000", accept: ["60,000", "60000", "about 60,000"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 38,006 in words.",
    answer: "Thirty-eight thousand, six", accept: ["thirty-eight thousand, six"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is another way to write 52,000?",
    choices: ["52 hundreds", "520 hundreds", "52 tens", "5 ten-thousands + 2 hundreds"], answer: "520 hundreds",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia wrote \"forty thousand, sixty\" as 40,600. Find Nia's mistake and write the number correctly.",
    answer: "40,060", accept: ["40060", "Sixty is 6 tens, so the 6 belongs in the tens place: 40,060. Nia put the 6 in the hundreds place, which makes six hundred, not sixty."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Three farms grew 9,860, 10,240 and 9,608 kilograms of potatoes. Order the farms from least to most.",
    answer: "9,608; 9,860; 10,240", accept: ["9,608, 9,860, 10,240"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compare, using <, > or =: 35,705 ___ 35,750. (b) Round 35,750 to the nearest hundred.",
    answer: "(a) < (b) 35,800", accept: ["<; 35,800", "< and 35,800"],
    hints: ["", "", ""],
  },
];
