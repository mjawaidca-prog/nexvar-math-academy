// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U07-linear-functions.md (outcome AB-G9-9F1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For f(x) = 6x - 4, find f(7).",
    answer: "38",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which function matches this table? x: 0, 1, 2, 3 -> y: 5, 9, 13, 17",
    choices: ["f(x) = 5x + 4", "f(x) = 4x + 5", "f(x) = 9x + 5", "f(x) = 4x - 5"], answer: "f(x) = 4x + 5",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A tank is filling. At 2 minutes it holds 11 L; at 5 minutes it holds 26 L. Find the filling rate, with units.",
    answer: "5 litres per minute", accept: ["5 L/min"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A road trip's remaining distance is modelled by D(t) = 900 - 60t, where D is kilometres remaining after t hours. State the D-intercept and the t-intercept, and interpret each in context.",
    answer: "D-intercept 900: the trip starts 900 km from the destination. t-intercept 15: the trip ends after 15 hours", accept: ["D-intercept: 900 km (distance remaining at t = 0); t-intercept: 15 h (distance remaining is 0)", "900; 15"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A function counts the students in a class photo: whole students only, at most 30 students. Its domain is:",
    choices: ["{x | x ≤ 30, x ∈ R}", "{x | 0 ≤ x ≤ 30, x ∈ Z}", "{x | x ≥ 30, x ∈ Z}", "{x | 0 ≤ x ≤ 30, x ∈ Q}"], answer: "{x | 0 ≤ x ≤ 30, x ∈ Z}",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "For h(x) = 8x + 3, find the input when the output is 59.",
    answer: "x = 7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Generate the first four terms of the arithmetic sequence defined by a(n) = 6n + 1.",
    answer: "7, 13, 19, 25",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A catering company charges a booking fee plus a rate per hour. At 0 hours the charge is $25 (the fee alone); at 4 hours the total is $65. (a) Express the charge in function notation. (b) Find the charge for 9 hours.",
    answer: "C(h) = 10h + 25; C(9) = $115", accept: ["(a) C(h) = 10h + 25 (b) $115"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A plant is 18 cm tall at week 2 and 34 cm tall at week 6. Assuming linear growth, estimate its height at week 5.",
    answer: "30 cm", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the cleaning-service function C(h) = 30h + 80 (h hours, C dollars), Tom says: \"The slope is 80 and the starting charge is $30.\" Find Tom's mistake and state both values correctly.",
    answer: "The slope is 30 dollars per hour; the starting charge is $80", accept: ["Tom swapped the two numbers. The slope is 30 (dollars per hour - the coefficient of h); the starting charge (value at h = 0) is $80.", "Slope 30; starting charge $80"],
    hints: ["", "", ""],
  },
];
