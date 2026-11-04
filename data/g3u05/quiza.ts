// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U05-multiply-divide-facts.md (outcome AB-G3-3N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Recall: 4 × 8 = ___",
    answer: "32",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Recall: 72 ÷ 9 = ___",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "7 × 12 is easiest to compute as...",
    choices: ["7 × 10 + 7 × 2", "7 × 12 + 12", "70 × 2", "12 + 7"], answer: "7 × 10 + 7 × 2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply in parts: 4 × 16 = ___",
    answer: "64",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A pack holds 11 stickers. Jayden buys 7 packs. How many stickers does he buy?",
    answer: "77 stickers", accept: ["77"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Divide by partitioning: 92 ÷ 4 = ___",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "□ × 8 = 48. □ = ___",
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tomas computes 9 × 6 by compensation: \"10 × 6 = 60, so 9 × 6 = 60 + 6 = 66.\" Find Tomas's mistake and give the correct product.",
    answer: "54", accept: ["Tomas used 10 groups, which is one group TOO MANY, so the extra group must come OFF, not go on: 60 - 6 = 54. Correct product: 54"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "73 students are put into teams of 8. How many full teams are there, and how many students are left over?",
    answer: "9 full teams, 1 student left over", accept: ["9 r 1", "9 teams, 1 left over"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Is 7 × 9 = 64 correct? Show the check using division, and give the correct product.",
    answer: "No - the correct product is 63", accept: ["63", "No. The check: 64 ÷ 7 is not a whole number of groups (7 × 9 = 63 and 7 × 10 = 70 - 64 sits between family products), so 64 cannot be 7 × 9. Correct product: 63 (check: 63 ÷ 7 = 9)"],
    hints: ["", "", ""],
  },
];
