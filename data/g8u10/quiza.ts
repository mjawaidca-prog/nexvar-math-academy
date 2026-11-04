// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U10-linear-functions.md (outcome AB-G8-8F1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this quiz are Q4 and Q9, per the source mastery rule.

import type { PracticeItem } from "../u04";

export const G8U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the slope of the line through (2, 3) and (6, 15).",
    answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which equation has slope -3 and y-intercept 4?",
    choices: ["y = 4x - 3", "y = -3x + 4", "y = -3x - 4", "y = 3x + 4"], answer: "y = -3x + 4",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A table shows (0, 1), (1, 4), (2, 7), (3, 11). Is this a linear function? Justify with the outputs.",
    answer: "No - the differences are 3, 3, 4: not constant, so not linear.", accept: ["No"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A graph is described: the line crosses the y-axis at (0, -3) and passes through (2, 5). Write the equation of the line in slope-intercept form.",
    answer: "y = 4x - 3", accept: ["y=4x-3"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The x-intercept of y = 2x + 8 is:",
    choices: ["(0, 8)", "(4, 0)", "(-4, 0)", "(-8, 0)"], answer: "(-4, 0)",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Line P is y = -(2/3)x + 1. Give the slope of a line perpendicular to line P.",
    answer: "3/2",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A drone climbs steadily from 50 m at 0 minutes to 170 m at 6 minutes. What is its rate of change of height, in metres per minute?",
    answer: "20 m per minute", accept: ["20", "20 m/min"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "A student writes: \"The x-intercept of y = 3x - 9 is (0, -9).\" Find the error and give the correct x-intercept.",
    answer: "(3, 0)", accept: ["(0, -9) is the y-intercept, not the x-intercept. Setting y = 0: 0 = 3x - 9 gives x = 3, so the x-intercept is (3, 0)."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line passes through (0, 5) and (5, 0). State (a) both intercepts as ordered pairs and (b) the slope.",
    answer: "(a) y-intercept (0, 5); x-intercept (5, 0). (b) Slope -1", accept: ["(0, 5); (5, 0); -1", "(a) (0, 5) and (5, 0) (b) -1"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A gym's total cost graph passes through (0 months, $80) and (6 months, $260). (a) Find the monthly rate (the slope). (b) Write the equation for cost C after m months. (c) What is the total cost at 12 months?",
    answer: "(a) $30 per month (b) C = 30m + 80 (c) $440", accept: ["(a) 30 (b) C = 30m + 80 (c) 440", "30; C = 30m + 80; $440"],
    hints: ["", "", ""],
  },
];
