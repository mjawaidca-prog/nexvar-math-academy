// Quiz B - parallel retake form (BC Grade 5, financial literacy: plans and budgets)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG5U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Income is $110 and expenses are $72. How much is left for saving?",
    answer: "$38", accept: ["38"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You save $14 a week. How many weeks to reach an $84 goal?",
    answer: "6 weeks", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an expense?",
    choices: ["A weekly allowance", "Buying a transit pass", "Pay from a paper route", "A cash gift"], answer: "Buying a transit pass",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Income is $95. Expenses are $27, $13, and $40. How much is left for saving?",
    answer: "$15", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You have saved $93 toward a $120 goal. How much more do you need?",
    answer: "$27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "What is a savings goal?",
    choices: ["Money you spend each week", "A set amount you plan to save toward something", "The total of your expenses", "Money a store gives back as change"], answer: "A set amount you plan to save toward something",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You save $25 a week. How much is saved after 4 weeks?",
    answer: "$100", accept: ["100"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar's income is $80 and his expenses are $65. He says: \"My savings are $145.\" Find Omar's mistake and give the correct amount he can save.",
    answer: "$15", accept: ["15", "Savings = income - expenses = 80 - 65 = $15, not the sum $145"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Each week Jess earns $45 and spends $33. Her goal is $60. How many weeks until she reaches it?",
    answer: "5 weeks", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Income is $310 and expenses are $267. How much is left for saving each month? (b) At $18 saved a month, how many months reach a $90 goal?",
    answer: "(a) $43 (b) 5 months", accept: ["43; 5", "(a) 43 (b) 5"],
    hints: ["", "", ""],
  },
];
