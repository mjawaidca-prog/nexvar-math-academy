// C10U07 Quiz B - transcribed from curriculum/content/C10U07-linear-relations-functions.md
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const C10U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A delivery scooter's graph (distance from the shop in km against time in minutes) rises from (0, 0) to (10, 4), is flat to (18, 4), then falls to (30, 0). (a) For how long was the scooter stopped at the delivery point? (b) How long was the whole trip?",
    answer: "(a) 8 min (flat from t = 10 to t = 18). (b) 30 min.",
    accept: ["(a) 8 min (b) 30 min", "8 min; 30 min"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is {(-1, 3), (0, 3), (1, 4), (2, 4)} a function? Give a reason.",
    answer: "Yes - every input (-1, 0, 1, 2) appears once; repeated outputs are allowed.",
    accept: ["Yes - no input repeats"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the slope of the line through (1, -2) and (5, 6)?",
    choices: ["-2", "1/2", "8", "2"],
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A gym charges $30 per month with no sign-up fee. The total paid is C dollars after m months. Identify the independent and dependent variables, and state whether the relation is linear.",
    answer: "Independent: m (months). Dependent: C (total paid). Linear - a constant $30 per month. (Equation: C = 30m.)",
    accept: ["Independent m; dependent C; linear", "m independent, C dependent, linear (C = 30m)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "For y = 4x - 20, state the x- and y-intercepts as ordered pairs.",
    answer: "y-intercept (0, -20); x-intercept (5, 0)",
    accept: ["(0, -20); (5, 0)", "y-intercept (0, -20), x-intercept (5, 0)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "The line with slope 3 through (2, 5) has equation:",
    choices: ["y = 3x + 5", "y = 3x - 11", "y = 3x - 1", "y = 3x + 1"],
    answer: "y = 3x - 1",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write y = -(1/4)x + 2 in general form, following the convention (integers, A >= 0).",
    answer: "x + 4y - 8 = 0",
    accept: ["x + 4y - 8 = 0"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "To find the equation through (0, 3) and (2, 9), Luis computes the slope (9 - 3) / (2 - 0) = 3 correctly, then writes y = 3x + 9, \"because the line passes through (2, 9).\" Find Luis's error and give the correct equation, verified at both points.",
    answer: "y = 3x + 3",
    accept: ["Luis used the y-value at x = 2 as b. b is the value at x = 0, which the given point (0, 3) states directly: b = 3. Correct equation: y = 3x + 3. Check: (0, 3): 0 + 3 = 3; (2, 9): 6 + 3 = 9. (Luis's y = 3x + 9 fails (0, 3): 9 is not 3.)", "b should be 3, not 9; correct equation y = 3x + 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "For g(x) = 4x - 6: (a) find g(5); (b) find x so that g(x) = 6.",
    answer: "(a) g(5) = 20 - 6 = 14. (b) 6 = 4x - 6 -> 4x = 12 -> x = 3.",
    accept: ["(a) 14 (b) x = 3", "g(5) = 14; x = 3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A candle's height graph is the line through (0, 24) and (6, 0) (height in cm, time in hours). (a) State both intercepts and what each means. (b) Find the slope and what it means. (c) State the domain restriction imposed by the context.",
    answer: "(0, 24), (6, 0); -4 cm/h; 0 <= t <= 6",
    accept: ["(0, 24) start 24 cm; (6, 0) burned away at 6 h; slope -4 cm/h; domain 0 <= t <= 6", "(a) (0, 24), (6, 0) (b) -4 cm/h (c) 0 <= t <= 6", "(a) y-intercept (0, 24): the candle starts 24 cm tall. x-intercept (6, 0): it has burned away after 6 h. (b) Slope = (0 - 24) / (6 - 0) = -4 cm/h: it shrinks 4 cm per hour. (c) Domain: 0 <= t <= 6 (hours) - the model ends when the candle is gone."],
    hints: ["", "", ""],
  },
];
