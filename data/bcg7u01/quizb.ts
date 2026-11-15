// Quiz B - parallel retake form (BC Grade 7, financial literacy: tax, tips, discounts)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG7U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the GST (5%) on a $120 purchase?",
    answer: "$6", accept: ["6", "$6.00"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the PST (7%) on a $120 purchase in BC?",
    answer: "$8.40", accept: ["8.40", "8.4"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "An item costs $150 before tax. What is the total cost with 12% tax?",
    answer: "$168", accept: ["168"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A meal costs $70. How much is a 10% tip on the meal?",
    answer: "$7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A $50 game is 40% off. What is the sale price (before tax)?",
    answer: "$30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "15% of $200 is:",
    choices: ["$15", "$20", "$30", "$35"], answer: "$30",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A game costs $60. What is the total cost with 12% tax?",
    answer: "$67.20", accept: ["67.20", "67.2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Liam says a 50% discount on a $90 jacket means he pays $40. Find Liam's mistake and give the correct amount he pays (before tax).",
    answer: "$45", accept: ["45", "50% of 90 is 45, so he pays 90 - 45 = $45"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A haircut costs $36. How much is a 20% tip on the haircut?",
    answer: "$7.20", accept: ["7.20", "7.2"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A coat costs $150. It is 10% off, then 12% tax is added to the sale price. (a) Sale price? (b) Total cost after tax?",
    answer: "(a) $135 (b) $151.20", accept: ["135; 151.20", "(a) 135 (b) 151.20", "135; 151.2"],
    hints: ["", "", ""],
  },
];
