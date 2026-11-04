// Quiz B - parallel retake form
// Transcribed from curriculum/content/G8U06-inequalities.md (outcome AB-G8-8A3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which inequality is strict?",
    choices: ["x ≥ 0", "x ≤ -7", "x > -7", "5 ≥ x"], answer: "x > -7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Describe the number-line model of x ≥ -3: the dot and the shading direction.",
    answer: "Closed dot at -3, shading to the right",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A ray has a closed dot at 6 with shading to the left. Write the inequality.",
    answer: "x ≤ 6", accept: ["x <= 6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is -5 a solution of x + 8 < 3? Show the substitution.",
    answer: "No", accept: ["No - -5 + 8 = 3, and 3 < 3 is false"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "\"You need at least 60 points to pass the level.\" Let p = the number of points. The inequality is:",
    choices: ["p < 60", "p ≤ 60", "p > 60", "p ≥ 60"], answer: "p ≥ 60", accept: ["p >= 60"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "\"A puppy must weigh less than 4 kg to ride in the cabin carrier.\" Let w = the puppy's mass, in kg. Write the inequality.",
    answer: "w < 4",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From the set {-3, -1, 2, 5}, list all solutions of x - 2 < 1, showing each test.",
    answer: "{-3, -1, 2}", accept: ["{-3, -1, 2} - tests: -3 - 2 = -5 < 1 true; -1 - 2 = -3 < 1 true; 2 - 2 = 0 < 1 true; 5 - 2 = 3 < 1 false", "-3, -1 and 2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar models x ≥ 5 with an open dot at 5, explaining: \"5 is where the solutions start, and starting points are open.\" Find Omar's mistake and describe the correct model.",
    answer: "Closed dot at 5, shading to the right", accept: ["The dot must be CLOSED. x ≥ 5 is non-strict and 5 is itself a solution (5 ≥ 5 is true); \"where the solutions start\" does not decide the dot - inclusion does. Correct model: closed dot at 5, shading to the right.", "The dot must be closed because 5 is a solution"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A sign at the fair reads \"Children under 5 ride free.\" Noah is exactly 5 years old; his sister is 4. Write the inequality (a = age in years) and state who rides free, with substitution checks.",
    answer: "a < 5; his sister rides free; Noah does not", accept: ["a < 5. His sister rides free: 4 < 5 is true. Noah does not: 5 < 5 is false - \"under 5\" is strict.", "a < 5; the sister rides free, Noah does not"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the inequality 5 - 2x ≥ 5, test x = -2, x = 0 and x = 1. List the solutions, showing every substitution.",
    answer: "{-2, 0}", accept: ["Solutions {-2, 0}. x = -2: 5 - 2(-2) = 9 ≥ 5 true. x = 0: 5 - 0 = 5 ≥ 5 true (boundary, non-strict). x = 1: 5 - 2(1) = 3 ≥ 5 false.", "-2 and 0"],
    hints: ["", "", ""],
  },
];
