// Quiz A - first attempt form (BC Grade 7, financial literacy: tax, tips, discounts)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG7U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the GST (5%) on an $80 purchase?",
    answer: "$4", accept: ["4", "$4.00"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the PST (7%) on an $80 purchase in BC?",
    answer: "$5.60", accept: ["5.60", "5.6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "An item costs $200 before tax. What is the total cost with 12% tax?",
    answer: "$224", accept: ["224"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A meal costs $45. How much is a 20% tip on the meal?",
    answer: "$9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A $90 hoodie is 10% off. What is the sale price (before tax)?",
    answer: "$81", accept: ["81"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "25% of $60 is:",
    choices: ["$25", "$15", "$20", "$12"], answer: "$15",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A book costs $25. What is the total cost with 12% tax?",
    answer: "$28", accept: ["28"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ava calculates the 12% tax on $50 by multiplying 50 x 12 and gets $600 of tax. Find Ava's mistake and give the correct tax.",
    answer: "$6", accept: ["6", "12% means multiply by 0.12: 0.12 x 50 = $6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A dinner bill is $80. How much is a 15% tip on the bill?",
    answer: "$12", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bike costs $300. It is 20% off, then 12% tax is added to the sale price. (a) Sale price? (b) Total cost after tax?",
    answer: "(a) $240 (b) $268.80", accept: ["240; 268.80", "(a) 240 (b) 268.80", "240; 268.8"],
    hints: ["", "", ""],
  },
];
