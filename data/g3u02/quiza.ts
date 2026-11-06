// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U02-money.md (outcome AB-G3-3N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many cents are 5 dimes worth?",
    answer: "50¢", accept: ["50 cents", "50"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many dollars are 4 toonies worth?",
    answer: "$8", accept: ["8 dollars", "8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which collection is worth 90¢?",
    choices: ["3 quarters and 1 dime", "2 quarters and 4 dimes", "9 dimes and 1 nickel", "1 quarter and 6 dimes"], answer: "2 quarters and 4 dimes",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Count: one $10 bill, 2 toonies and 1 loonie. How many dollars is that?",
    answer: "$15", accept: ["15 dollars", "15"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A muffin costs 85¢. Zoe pays with 3 quarters and 2 nickels. Did she pay the exact amount?",
    answer: "Yes — exact. She paid 85¢", accept: ["Yes, she paid exactly 85¢", "Yes - exact"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 14 dollars the French way.",
    answer: "14 $", accept: ["14$"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which collection is worth the most?",
    choices: ["4 quarters", "9 dimes", "18 nickels", "3 quarters and 3 nickels"], answer: "4 quarters",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli counted 2 quarters and 2 dimes and wrote 60¢. Find Eli's mistake and give the correct total.",
    answer: "70¢", accept: ["70 cents", "70", "Eli counted the quarters and only one dime (25 + 25 + 10 = 60) — one dime was left out of the run. The correct total is 25 + 25 + 10 + 10 = 70¢."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Max has one $5 bill, 1 loonie and 2 quarters. Write the value of his money as dollars and cents.",
    answer: "6 dollars and 50 cents", accept: ["6 dollars and 50¢", "$6 and 50 cents"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this mixed collection and write its value as dollars and cents: two $10 bills, 1 toonie, 3 quarters and 1 dime.",
    answer: "22 dollars and 85 cents", accept: ["22 dollars and 85¢", "$22 and 85 cents", "$22.85", "22 dollars 85 cents"],
    hints: ["", "", ""],
  },
];
