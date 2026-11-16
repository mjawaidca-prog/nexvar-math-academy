// Quiz B - parallel retake form
// ON G6 C3.1/C3.2 Coding: efficient code with conditional statements.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A program must add 9 to a total four times. Which code is the most efficient way to do exactly that?",
    choices: [
      "Write 'add 9 to total' on four separate lines",
      "repeat 9 times: add 4 to total",
      "repeat 4 times: add 9 to total",
      "repeat 36 times: add 1 to total",
    ],
    answer: "repeat 4 times: add 9 to total",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code: set total to 1. repeat 4 times: add 6 to total. What is the final value of total?",
    answer: "25", accept: ["twenty-five", "twenty five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set total to 0. repeat 3 times: add 5 to total, then add 1 to total. What is the final value of total?",
    answer: "18", accept: ["eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Code: set mark to 59. if mark >= 60 then: display 'Pass'. else: display 'Retry'. What does the code display? (>= means 'greater than or equal to'.)",
    choices: ["Pass", "Retry", "Both messages", "Nothing"],
    answer: "Retry",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Code: set total to 0. repeat 8 times: add 3 to total. The repeat count is changed from 8 to 5. What is the new final value of total?",
    answer: "15", accept: ["fifteen"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Original: set score to 0, then 'add 8 to score' on 5 separate lines. Altered: set score to 0. repeat 5 times: add 8 to score. What is the effect of the alteration?",
    choices: [
      "The outcome changes from 40 to 8, and the code is less efficient",
      "The outcome changes from 8 to 40, and the code is more efficient",
      "The outcome stays 40, and the code is more efficient",
      "Nothing changes at all",
    ],
    answer: "The outcome stays 40, and the code is more efficient",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: set savings to 140. if savings >= 150 then: display 'Goal reached'. else: display 'Keep saving'. What does the code display?",
    answer: "Keep saving", accept: ["keep saving"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 0. repeat 4 times: add 6 to total. if total >= 24 then: add 2 to total. What is the final value of total?",
    answer: "26", accept: ["twenty-six", "twenty six"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A repeat block makes code more efficient mainly because it...",
    choices: [
      "changes the final answer to a bigger number",
      "replaces many repeated lines with one block",
      "removes the need for a starting value",
      "checks a condition for you",
    ],
    answer: "replaces many repeated lines with one block",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Writing 'add 8 to total' on three separate lines and writing 'repeat 3 times: add 8 to total' give different final totals.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
];
