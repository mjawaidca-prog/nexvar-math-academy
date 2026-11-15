// Quiz A - first attempt form
// BC G6 "financial literacy"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG6U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Nora saves $7 a week toward a tent that costs $63. She has already saved $28. How many more weeks until she can buy the tent?",
    answer: "5 weeks", accept: ["5", "five weeks"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is a WANT?",
    choices: ["School shoes", "A winter coat", "A third video game controller", "Groceries for dinner"], answer: "A third video game controller",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Ben is planning his $60. He sets aside $25 for a gift and $18 for games, and saves the rest. How much does he save?",
    answer: "$17", accept: ["17", "17 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A box of 8 granola bars costs $4.80. A box of 12 granola bars costs $6.60. Which box costs less per bar?",
    answer: "The box of 12 bars", accept: ["box of 12", "the 12-box", "12 bars", "the box of 12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is a saving goal?",
    choices: ["Money you spend on snacks each week", "A specific amount you plan to save for a specific purpose", "The most money you have ever held", "A bill you have to pay"], answer: "A specific amount you plan to save for a specific purpose",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You save $15 a week. How many weeks will it take to save $120?",
    answer: "8 weeks", accept: ["8", "eight weeks"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is NOT an informed purchasing decision?",
    choices: ["Checking the price per unit", "Reading the return policy", "Buying without comparing prices", "Waiting for a sale"], answer: "Buying without comparing prices",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim says: \"The $84 game will take me 6 weeks to save for, at $12 a week.\" Find Kim's mistake: how many weeks will it really take?",
    answer: "7 weeks", accept: ["7", "seven weeks", "Kim multiplied wrong. 6 x $12 = $72, which is not enough. $84 / $12 = 7 weeks."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Omar has $38. A ball costs $19 and a pump costs $24. Can he buy both? If not, how much more money does he need?",
    answer: "No, he needs $5 more", accept: ["no, $5 more", "$5 more", "5 more dollars", "no"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) You save $11 a week toward skates that cost $88. How many weeks will it take? (b) Which is the better buy: 5 apples for $4.00, or 8 apples for $6.00?",
    answer: "(a) 8 weeks (b) 8 apples for $6.00", accept: ["8 weeks; 8 apples for $6.00", "(a) 8 weeks. (b) The 8 apples - $6.00 / 8 = $0.75 each, which beats $4.00 / 5 = $0.80 each."],
    hints: ["", "", ""],
  },
];
