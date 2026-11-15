// Quiz B - parallel retake form
// BC G9 "financial literacy"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG9U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How much simple interest is earned on $450 at 2% per year in 1 year?",
    answer: "$9", accept: ["9", "9 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How much simple interest is earned on $2,000 at 1.5% per year over 2 years?",
    answer: "$60", accept: ["60", "60 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "You deposit $600 at 5% simple interest for 1 year. What is the total value after that year?",
    choices: ["$605", "$650", "$630", "$600"], answer: "$630",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A budget has income of $350 and expenses of $120, $95 and $60. How much is left over?",
    answer: "$75", accept: ["75", "75 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these is an EXPENSE?",
    choices: ["A paycheque from a part-time job", "Interest the bank pays you", "The electricity bill", "A cash gift you receive"], answer: "The electricity bill",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A planned purchase - a bicycle - costs $308. You save $28 a month. How many months will it take?",
    answer: "11 months", accept: ["11", "eleven months"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An account earned $25 of interest on a principal of $500 in 1 year. What was the interest rate?",
    answer: "5%", accept: ["5", "5 percent", "0.05"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"I borrowed $300 at 8% simple interest for 1 year, so I will repay exactly $300.\" Find Ana's mistake: what is the correct total repayment?",
    answer: "$324", accept: ["324", "324 dollars", "Ana forgot the interest. 300 x 0.08 = $24 of interest, so she repays 300 + 24 = $324."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What does the principal mean in I = P x r x t?",
    choices: ["The interest earned each year", "The starting amount deposited or borrowed", "The percent charged per year", "The number of years"], answer: "The starting amount deposited or borrowed",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How much interest is earned on $800 at 3.5% per year in 1 year? (b) A budget has income of $720 and expenses of $690. How much is left over?",
    answer: "(a) $28 (b) $30", accept: ["28; 30", "$28 and $30"],
    hints: ["", "", ""],
  },
];
