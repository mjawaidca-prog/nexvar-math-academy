// C10U07 Quiz A - transcribed from curriculum/content/C10U07-linear-relations-functions.md
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const C10U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dog walker's graph (distance from home in km against time in minutes) rises from (0, 0) to (15, 1.5), is flat to (25, 1.5), then falls to (40, 0). (a) For how long was the walker away from home? (b) For how long did the walker stay at the far point?",
    answer: "(a) 40 min. (b) 10 min",
    accept: ["(a) 40 min (b) 10 min", "40 min; 10 min (flat from t = 15 to t = 25)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is {(2, 5), (3, 5), (4, 6), (4, 8)} a function? Give a reason.",
    answer: "No - the input 4 is paired with two outputs, 6 and 8.",
    accept: ["No - input 4 has two outputs, 6 and 8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the slope of the line through (2, 3) and (6, 19)?",
    choices: ["1/4", "16", "4", "5"],
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A printer charges an $8 setup fee plus $0.50 per page. The total cost is C dollars for p pages. Identify the independent and dependent variables, and state whether the relation is linear.",
    answer: "Independent: p (pages). Dependent: C (cost). Linear - the cost grows by a constant $0.50 per page. (Equation: C = 0.5p + 8.)",
    accept: ["Independent p; dependent C; linear", "p independent, C dependent, linear (C = 0.5p + 8)", "p is independent, C dependent; linear"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "For y = -3x + 12, state the x- and y-intercepts as ordered pairs.",
    answer: "y-intercept (0, 12); x-intercept (4, 0)",
    accept: ["(0, 12); (4, 0)", "y-intercept (0, 12), x-intercept (4, 0)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "The line with slope -2 through (1, 7) has equation:",
    choices: ["y = -2x + 7", "y = -2x + 9", "y = -2x + 5", "y = 2x + 9"],
    answer: "y = -2x + 9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write y = (2/3)x - 5 in general form, following the convention (integers, A >= 0).",
    answer: "2x - 3y - 15 = 0",
    accept: ["2x - 3y - 15 = 0"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "To find the equation through (0, 4) and (3, 10), Kim computes the slope (10 - 4) / (3 - 0) = 2 correctly, then writes y = 2x + 10, \"because the line passes through (3, 10).\" Find Kim's error and give the correct equation, verified at both points.",
    answer: "y = 2x + 4",
    accept: ["Kim used the y-value at x = 3 as b. b is the value at x = 0, which the given point (0, 4) states directly: b = 4. Correct equation: y = 2x + 4. Check: (0, 4): 0 + 4 = 4; (3, 10): 6 + 4 = 10. (Kim's y = 2x + 10 fails (0, 4): 10 is not 4.)", "b should be 4, not 10; correct equation y = 2x + 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "For f(x) = 6 - 2x: (a) find f(-2); (b) find x so that f(x) = 0.",
    answer: "(a) f(-2) = 6 - 2(-2) = 10. (b) 0 = 6 - 2x -> x = 3.",
    accept: ["(a) 10 (b) x = 3", "f(-2) = 10; x = 3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A tank drains along the line through (0, 100) and (25, 0) (volume in litres, time in minutes). (a) State both intercepts and what each means. (b) Find the slope and what it means. (c) State the domain restriction imposed by the context.",
    answer: "(0, 100), (25, 0); -4 L/min; 0 <= t <= 25",
    accept: ["(0, 100) start 100 L; (25, 0) empty at 25 min; slope -4 L/min; domain 0 <= t <= 25", "(a) (0, 100), (25, 0) (b) -4 L/min (c) 0 <= t <= 25", "(a) y-intercept (0, 100): the tank starts with 100 L. x-intercept (25, 0): the tank is empty after 25 min. (b) Slope = (0 - 100) / (25 - 0) = -4 L/min: it drains 4 litres per minute. (c) Domain: 0 <= t <= 25 (minutes) - time cannot be negative, and the model ends when the tank is empty."],
    hints: ["", "", ""],
  },
];
