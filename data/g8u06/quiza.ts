// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U06-inequalities.md (outcome AB-G8-8A3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which inequality is non-strict?",
    choices: ["x > 8", "x < -4", "x ≥ -4", "y < 0"], answer: "x ≥ -4", accept: ["x >= -4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Describe the number-line model of x < 7: the dot and the shading direction.",
    answer: "Open dot at 7, shading to the left",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A ray has an open dot at -5 with shading to the right. Write the inequality.",
    answer: "x > -5",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is 9 a solution of x - 5 ≥ 4? Show the substitution.",
    answer: "Yes", accept: ["Yes - 9 - 5 = 4, and 4 ≥ 4 is true", "Yes, 4 >= 4 is true"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "\"A team may have at most 12 players.\" Let p = the number of players. The inequality is:",
    choices: ["p < 12", "p ≤ 12", "p > 12", "p ≥ 12"], answer: "p ≤ 12", accept: ["p <= 12"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "\"A water tank must contain more than 200 L to start the pump.\" Let V = the volume of water in the tank, in litres. Write the inequality.",
    answer: "V > 200",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From the set {-2, 0, 1, 4}, list all solutions of 2x ≤ 4, showing each test.",
    answer: "{-2, 0, 1}", accept: ["{-2, 0, 1} - tests: 2(-2) = -4 ≤ 4 true; 2(0) = 0 ≤ 4 true; 2(1) = 2 ≤ 4 true; 2(4) = 8 ≤ 4 false", "-2, 0 and 1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena says: \"-3 is a solution of x + 1 > -2, because -3 + 1 = -2, and -2 is basically greater than -2.\" Find Lena's mistake and give the correct verdict.",
    answer: "-3 is NOT a solution", accept: ["Lena's arithmetic is right but her comparison is wrong. -2 > -2 is FALSE - a number is never greater than itself, and \"basically greater\" is not a relation. -3 is NOT a solution of x + 1 > -2.", "-3 is not a solution because -2 > -2 is false"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A ride requires riders to be at least 130 cm tall. Amara is exactly 130 cm tall; her brother is 128 cm tall. Write the inequality (h = height in cm) and state who may ride, with substitution checks.",
    answer: "h ≥ 130; Amara may ride; her brother may not", accept: ["h ≥ 130. Amara may ride: 130 ≥ 130 is true. Her brother may not: 128 ≥ 130 is false.", "h >= 130; Amara rides, her brother does not"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the inequality 3x + 1 ≤ 10, test x = 2, x = 3 and x = 4. List the solutions, showing every substitution.",
    answer: "{2, 3}", accept: ["Solutions {2, 3}. x = 2: 3(2) + 1 = 7 ≤ 10 true. x = 3: 3(3) + 1 = 10 ≤ 10 true (boundary, non-strict). x = 4: 3(4) + 1 = 13 ≤ 10 false.", "2 and 3"],
    hints: ["", "", ""],
  },
];
