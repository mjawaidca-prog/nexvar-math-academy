// Quiz B - parallel retake form. Ontario ON-F1.6/F1.5/F1.4.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG8U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A $90 item is on sale for 10% off. What is the sale price?",
    answer: "$81",
    accept: ["81", "81 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A card's annual fee is charged...",
    choices: ["Only when you miss a payment", "Every year for having the card", "Only in the first month"],
    answer: "Every year for having the card",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "You save $500 at 10% compounded yearly. What is the balance after Year 1?",
    answer: "$550",
    accept: ["550", "550 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A loyalty program gives 2 points per $1 spent. How many points on a $175 purchase?",
    answer: "350 points",
    accept: ["350"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Net yearly cost of a card with a $29 annual fee and $29 of rewards is...",
    choices: ["$58", "$0", "$29"],
    answer: "$0",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Continuing: $500 at 10% compounded yearly is $550 after Year 1. What is the balance after Year 2?",
    answer: "$605",
    accept: ["605", "605 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Simple interest is calculated on...",
    choices: ["The growing balance", "Only the original principal", "Principal plus all past interest"],
    answer: "Only the original principal",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You save $1,000 at 5% compounded yearly. What is the balance after 2 years, to the nearest cent?",
    answer: "$1,102.50",
    accept: ["1102.50", "1102.5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Spending $80 unplanned to earn $4 of loyalty points is...",
    choices: ["Good value", "Not good value", "Required by the program"],
    answer: "Not good value",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: in compound interest, Year 2 interest is calculated on a larger amount than Year 1 interest.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
