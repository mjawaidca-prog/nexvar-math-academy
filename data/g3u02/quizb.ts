// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U02-money.md (outcome AB-G3-3N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many cents are 6 nickels worth?",
    answer: "30¢", accept: ["30 cents", "30"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Count: 3 loonies and 2 toonies. How many dollars is that?",
    answer: "$7", accept: ["7 dollars", "7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which collection is worth $11?",
    choices: ["One $10 bill and 2 loonies", "One $5 bill and 3 toonies", "5 toonies", "One $10 bill and 1 toonie"], answer: "One $5 bill and 3 toonies",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Count: 2 quarters and 5 dimes. How many cents is that?",
    answer: "100¢", accept: ["100 cents", "100"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A juice box costs 70¢. Sam pays with 2 quarters and 2 dimes. Did he pay the exact amount?",
    answer: "Yes — exact. He paid 70¢", accept: ["Yes, he paid exactly 70¢", "Yes - exact"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 7 dollars the English way.",
    answer: "$7", accept: ["7 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which collection is worth 2 dollars and 25 cents?",
    choices: ["2 loonies and 1 quarter", "1 toonie and 2 dimes", "8 quarters", "1 loonie and 5 dimes"], answer: "2 loonies and 1 quarter",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam counted 3 quarters and 1 dime and wrote 75¢. Find Sam's mistake and give the correct total.",
    answer: "85¢", accept: ["85 cents", "85", "Sam counted the quarters and left the dime out of the run (25 + 25 + 25 = 75). The correct total is 25 + 25 + 25 + 10 = 85¢."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Ivy has one $20 bill, 2 loonies and 1 quarter. Write the value of her money as dollars and cents.",
    answer: "22 dollars and 25 cents", accept: ["22 dollars and 25¢", "$22 and 25 cents"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Count this mixed collection and write its value as dollars and cents: one $50 bill, 3 loonies, 2 quarters and 4 nickels.",
    answer: "53 dollars and 70 cents", accept: ["53 dollars and 70¢", "$53 and 70 cents", "$53.70", "53 dollars 70 cents"],
    hints: ["", "", ""],
  },
];
