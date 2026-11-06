// Quiz A - first attempt form
// Transcribed from curriculum/content/U05-QUIZ-A-and-B.md (outcome AB-MAT6-N8)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A vase holds 5 roses and 8 daisies. Write the ratio of roses to daisies.",
    answer: "5 : 8", accept: ["5:8"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which ratio is equivalent to 3 : 5?",
    choices: ["6 : 15", "9 : 15", "5 : 3", "12 : 25"], answer: "9 : 15",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve the proportion: 2/7 = n/21.",
    answer: "n = 6", accept: ["n=6", "6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the unit rate: a car travels 168 km in 4 hours. Give the rate in km per hour.",
    answer: "42 km per hour", accept: ["42 km/h", "42"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Muffins are sold in two packs: 4 muffins for $5.00, or 6 muffins for $6.90. Which pack is cheaper per muffin?",
    answer: "The 6-muffin pack", accept: ["6-muffin pack", "The 6 pack ($1.15 per muffin vs $1.25 per muffin)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find 30% of 90.",
    answer: "27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A bag holds 4 red counters and 6 blue counters. The ratio of red counters to all the counters in the bag is:",
    choices: ["4 : 6", "4 : 10", "6 : 10", "10 : 4"], answer: "4 : 10",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - proportion",
    question: "Solve the proportion: 5/6 = n/30.",
    answer: "n = 25", accept: ["n=25", "25"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Cyclist A rides 84 km in 3 hours. Cyclist B rides 100 km in 4 hours. Who is faster?",
    answer: "Cyclist A", accept: ["A", "Cyclist A (28 km/h vs 25 km/h)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - percent of a number",
    question: "Find 28% of 50.",
    answer: "14", accept: ["14"],
    hints: ["", "", ""],
  },
];
