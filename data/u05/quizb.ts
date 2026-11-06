// Quiz B - retake form
// Transcribed from curriculum/content/U05-QUIZ-A-and-B.md (outcome AB-MAT6-N8)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "There are 7 cats and 4 dogs at a shelter. Write the ratio of dogs to cats.",
    answer: "4 : 7", accept: ["4:7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which ratio is equivalent to 4 : 7?",
    choices: ["8 : 21", "12 : 21", "7 : 4", "16 : 35"], answer: "12 : 21",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve the proportion: 3/5 = n/20.",
    answer: "n = 12", accept: ["n=12", "12"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the unit rate: rice costs $36 for 9 kg. Give the rate in dollars per kg.",
    answer: "$4 per kg", accept: ["$4", "4"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Granola bars are sold in two packs: 3 bars for $2.85, or 5 bars for $4.50. Which pack is cheaper per bar?",
    answer: "The 5-bar pack", accept: ["5-bar pack", "The 5 pack ($0.90 per bar vs $0.95 per bar)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find 40% of 70.",
    answer: "28", accept: ["28"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A shelter has 7 cats and 4 dogs. The ratio of dogs to all the animals at the shelter is:",
    choices: ["4 : 7", "7 : 11", "4 : 11", "11 : 4"], answer: "4 : 11",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - proportion",
    question: "Solve the proportion: 4/9 = n/36.",
    answer: "n = 16", accept: ["n=16", "16"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Van A travels 195 km in 3 hours. Van B travels 140 km in 2 hours. Which van is faster?",
    answer: "Van B", accept: ["B", "Van B (70 km/h vs 65 km/h)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - percent of a number",
    question: "Find 24% of 50.",
    answer: "12", accept: ["12"],
    hints: ["", "", ""],
  },
];
