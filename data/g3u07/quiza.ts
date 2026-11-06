// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U07-equality-equations.md (outcome AB-G3-3A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is this equation true or false? 9 + 5 = 7 + 7",
    answer: "True", accept: ["true"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the missing number: 6 + □ = 8 + 5",
    answer: "7", accept: ["□ = 7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write the equation: \"16 is the same as twenty take away four.\"",
    answer: "16 = 20 - 4", accept: ["20 - 4 = 16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the equation: \"Four plus nine is the same as six plus seven.\"",
    answer: "4 + 9 = 6 + 7", accept: ["6 + 7 = 4 + 9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which equation is true?",
    choices: ["5 + 8 = 12", "3 x 4 = 11", "19 - 6 = 13", "10 + 6 = 15"], answer: "19 - 6 = 13",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A balance is level with □ + 5 on the left pan and 12 on the right pan. Which equation matches?",
    choices: ["□ + 12 = 5", "5 + 12 = □", "□ + 5 = 12", "□ - 5 = 12"], answer: "□ + 5 = 12",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Nora bought 8 more crayons and now has 20 crayons. How many crayons did she have at first? Write an equation and solve it.",
    answer: "12", accept: ["□ + 8 = 20, so □ = 12 crayons", "12 crayons"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve □ x 3 = 21, Ben used the wrong move: he did 21 + 3 and said □ = 24. Find Ben's error and solve correctly.",
    answer: "Ben added instead of undoing the multiplication by dividing; □ = 7; check: 3 x 7 = 21", accept: ["He should have divided; □ = 7", "□ = 7; check: 3 x 7 = 21"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve: 14 = □ - 5",
    answer: "19", accept: ["□ = 19"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and check",
    question: "Solve □ / 4 = 7. A check puts your answer back in place of □ to test the equation.",
    answer: "28", accept: ["□ = 28. Check: 28 / 4 = 7.", "□ = 28"],
    hints: ["", "", ""],
  },
];
