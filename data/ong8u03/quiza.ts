// Quiz A - first attempt form. Ontario ON-F1.6/F1.5/F1.4.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG8U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A $200 item is on sale for 20% off. What is the sale price?",
    answer: "$160",
    accept: ["160", "160 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Who is most affected by a credit card's interest rate?",
    choices: ["Someone who carries a balance month to month", "Someone who always repays in full", "Someone with no card"],
    answer: "Someone who carries a balance month to month",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "You save $200 at 10% compounded yearly. What is the balance after Year 1?",
    answer: "$220",
    accept: ["220", "220 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A loyalty program gives 3 points per $1 spent. How many points on a $60 purchase?",
    answer: "180 points",
    accept: ["180"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Net yearly cost of a card with a $50 annual fee and $35 of rewards is...",
    choices: ["$85", "$15", "$0"],
    answer: "$15",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Continuing: $200 at 10% compounded yearly is $220 after Year 1. What is the balance after Year 2?",
    answer: "$242",
    accept: ["242", "242 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Compound interest is calculated on...",
    choices: ["Only the original principal", "The principal plus interest already earned", "Only the fees"],
    answer: "The principal plus interest already earned",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You save $600 at 10% compounded yearly. What is the balance after 2 years?",
    answer: "$726",
    accept: ["726", "726 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "To judge a sale, the number that matters most is...",
    choices: ["The percent off", "The final price you pay", "The size of the sign"],
    answer: "The final price you pay",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: after 2 years at the same rate, compound interest earns more than simple interest on the same principal.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
