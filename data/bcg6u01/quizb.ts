// Quiz B - parallel retake form
// BC G6 "financial literacy"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG6U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Liam saves $9 a week toward a kite that costs $54. He has already saved $18. How many more weeks until he can buy the kite?",
    answer: "4 weeks", accept: ["4", "four weeks"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is a NEED?",
    choices: ["Birthday cake sprinkles", "A new phone case", "A poster for your wall", "A bus pass to get to school"], answer: "A bus pass to get to school",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Maya is planning her $80. She sets aside $30 for food and $22 for transit, and saves the rest. How much does she save?",
    answer: "$28", accept: ["28", "28 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A pack of 6 juice boxes costs $3.30. A pack of 9 juice boxes costs $5.40. Which pack costs less per juice box?",
    answer: "The pack of 6 juice boxes", accept: ["pack of 6", "the 6-pack", "6-pack", "the pack of 6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is a budget?",
    choices: ["A plan that shows money coming in and where it will go", "A list of things you wish you owned", "The total in your piggy bank right now", "A receipt from a store"], answer: "A plan that shows money coming in and where it will go",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You save $14 a week. How many weeks will it take to save $98?",
    answer: "7 weeks", accept: ["7", "seven weeks"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is NOT a saving strategy?",
    choices: ["Set money aside each time you are paid", "Make a list before you shop", "Track what you spend", "Use all your savings on a sale item you do not need"], answer: "Use all your savings on a sale item you do not need",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe says: \"The $90 headphones will take me 5 weeks to save for, at $15 a week.\" Find Zoe's mistake: how many weeks will it really take?",
    answer: "6 weeks", accept: ["6", "six weeks", "Zoe multiplied wrong. 5 x $15 = $75, which is not enough. $90 / $15 = 6 weeks."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Eli has $52. Shoes cost $35 and socks cost $21. Can he buy both? If not, how much more money does he need?",
    answer: "No, he needs $4 more", accept: ["no, $4 more", "$4 more", "4 more dollars", "no"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) You save $10 a week toward a helmet that costs $70. How many weeks will it take? (b) Which is the better buy: 3 pens for $2.70, or 5 pens for $4.00?",
    answer: "(a) 7 weeks (b) 5 pens for $4.00", accept: ["7 weeks; 5 pens for $4.00", "(a) 7 weeks. (b) The 5 pens - $4.00 / 5 = $0.80 each, which beats $2.70 / 3 = $0.90 each."],
    hints: ["", "", ""],
  },
];
