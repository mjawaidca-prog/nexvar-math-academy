// Quiz A - first attempt form (BC Grade 5, financial literacy: plans and budgets)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG5U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Income is $95 and expenses are $60. How much is left for saving?",
    answer: "$35", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You save $10 a week. How many weeks to reach a $70 goal?",
    answer: "7 weeks", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is income?",
    choices: ["Buying a transit pass", "Payment for walking a neighbour's dog", "Paying for a movie ticket", "Buying school supplies"], answer: "Payment for walking a neighbour's dog",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Income is $100. Expenses are $18, $22, and $35. How much is left for saving?",
    answer: "$25", accept: ["25"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You have saved $56 toward an $84 goal. How much more do you need?",
    answer: "$28", accept: ["28"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "What is a budget?",
    choices: ["A plan that compares income and expenses", "A list of things you want to buy", "Money kept in a bank", "A record of last year's spending only"], answer: "A plan that compares income and expenses",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You save $20 a week. How much is saved after 5 weeks?",
    answer: "$100", accept: ["100"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sofia's expenses are $45 + $35 + $25 and her income is $100. She says: \"I have $5 left for saving.\" Find her mistake and state the truth about her budget.",
    answer: "She has nothing left - her expenses total $105, which is $5 more than her income", accept: ["Her expenses are $105, $5 over her income, so she can save $0", "0", "$0 left; she is $5 over budget"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Each week Tom earns $34 and spends $21. His goal is $52. How many weeks until he reaches it?",
    answer: "4 weeks", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Income is $260 and expenses are $198. How much is left for saving each month? (b) How many months of that saving reach a $124 goal if you save $31 a month instead? Use the $31 figure for part (b).",
    answer: "(a) $62 (b) 4 months", accept: ["62; 4", "(a) 62 (b) 4"],
    hints: ["", "", ""],
  },
];
