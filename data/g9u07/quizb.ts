// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U07-linear-functions.md (outcome AB-G9-9F1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For g(x) = 4x + 9, find g(6).",
    answer: "33",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which function matches this table? x: 0, 1, 2, 3 -> y: 3, 8, 13, 18",
    choices: ["f(x) = 3x + 5", "f(x) = 5x + 3", "f(x) = 8x + 3", "f(x) = 5x - 3"], answer: "f(x) = 5x + 3",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A hiker's distance from the trailhead is 7 km after 1 hour and 19 km after 4 hours. Find her average rate, with units.",
    answer: "4 kilometres per hour", accept: ["4 km/h"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A generator's fuel is modelled by F(t) = 60 - 4t, where F is litres of fuel remaining after t hours. State the F-intercept and the t-intercept, and interpret each in context.",
    answer: "F-intercept 60: the tank starts full with 60 L. t-intercept 15: the fuel runs out after 15 hours", accept: ["F-intercept: 60 L (starting fuel); t-intercept: 15 h (fuel is 0)", "60; 15"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A stopwatch function uses times from 0 to 12 hours, where any real value of time is possible. Its domain is:",
    choices: ["{t | 0 ≤ t ≤ 12, t ∈ Z}", "{t | 0 ≤ t ≤ 12, t ∈ R}", "{t | t ≤ 12, t ∈ R}", "{t | 0 < t < 12, t ∈ Z}"], answer: "{t | 0 ≤ t ≤ 12, t ∈ R}",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "For k(x) = 5x - 6, find the input when the output is 39.",
    answer: "x = 9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Generate the first four terms of the arithmetic sequence defined by a(n) = 3n + 4.",
    answer: "7, 10, 13, 16",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A print shop charges a setup fee plus a price per shirt. At 0 shirts the charge is $12 (the fee alone); at 5 shirts the total is $47. (a) Express the charge in function notation. (b) Find the charge for 6 shirts.",
    answer: "C(s) = 7s + 12; C(6) = $54", accept: ["(a) C(s) = 7s + 12 (b) $54"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A liquid's temperature is 9 °C at hour 1 and 21 °C at hour 5. Assuming linear change, estimate the temperature at hour 3.",
    answer: "15 °C", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A car is rented by the whole day only, for at most 3 days. Ren writes the domain of the rental-cost function as D: {d | 0 ≤ d ≤ 3, d ∈ R}. Find Ren's mistake and write the correct domain.",
    answer: "D: {d | 0 ≤ d ≤ 3, d ∈ Z}", accept: ["Days are counted in whole numbers, so the domain must use the integers, not the reals. Correct: D: {d | 0 ≤ d ≤ 3, d ∈ Z}.", "{d | 0 <= d <= 3, d in Z}", "D: {d | 1 ≤ d ≤ 3, d ∈ Z}"],
    hints: ["", "", ""],
  },
];
