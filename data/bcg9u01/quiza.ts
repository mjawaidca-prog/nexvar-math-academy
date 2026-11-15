// Quiz A - first attempt form
// BC G9 "financial literacy"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG9U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How much simple interest is earned on $300 at 4% per year in 1 year?",
    answer: "$12", accept: ["12", "12 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How much simple interest is earned on $750 at 2% per year over 2 years?",
    answer: "$30", accept: ["30", "30 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "You deposit $1,000 at 3% simple interest for 1 year. What is the total value after that year?",
    choices: ["$1,003", "$1,030", "$1,300", "$1,000"], answer: "$1,030",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A budget has income of $200 and expenses of $65, $48 and $30. How much is left over?",
    answer: "$57", accept: ["57", "57 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these is INCOME?",
    choices: ["A rent payment", "A grocery bill", "Money earned mowing lawns", "A bus fare"], answer: "Money earned mowing lawns",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A planned purchase costs $264. You save $24 a month. How many months will it take?",
    answer: "11 months", accept: ["11", "eleven months"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An account earned $36 of interest on a principal of $600 in 1 year. What was the interest rate?",
    answer: "6%", accept: ["6", "6 percent", "0.06"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says: \"The interest on $900 at 5% for 2 years is $45.\" Find Max's mistake: what is the correct interest?",
    answer: "$90", accept: ["90", "90 dollars", "Max computed only one year. 900 x 0.05 = $45 per year, so 2 years earn $90."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In the formula I = P x r x t, what does t stand for?",
    choices: ["Total", "Tax", "Time in years", "Tip"], answer: "Time in years",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How much interest is earned on $1,500 at 4% per year in 1 year? (b) A budget has income of $640 and expenses of $585. How much is left over?",
    answer: "(a) $60 (b) $55", accept: ["60; 55", "$60 and $55"],
    hints: ["", "", ""],
  },
];
