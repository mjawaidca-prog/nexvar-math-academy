// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U10-linear-functions.md (outcome AB-G8-8F1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this quiz are Q4 and Q9, per the source mastery rule.

import type { PracticeItem } from "../u04";

export const G8U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the slope of the line through (1, 4) and (5, 12).",
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which equation has slope 2 and y-intercept -5?",
    choices: ["y = -5x + 2", "y = 2x - 5", "y = 2x + 5", "y = -2x - 5"], answer: "y = 2x - 5",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A table shows (0, 2), (1, 6), (2, 10), (3, 15). Is this a linear function? Justify with the outputs.",
    answer: "No - the differences are 4, 4, 5: not constant, so not linear.", accept: ["No"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A graph is described: the line crosses the y-axis at (0, 6) and passes through (3, 0). Write the equation of the line in slope-intercept form.",
    answer: "y = -2x + 6", accept: ["y=-2x+6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The x-intercept of y = -4x + 12 is:",
    choices: ["(0, 12)", "(-3, 0)", "(3, 0)", "(12, 0)"], answer: "(3, 0)",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Give the slope of a line perpendicular to y = (5/2)x - 7.",
    answer: "-2/5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A tank fills steadily from 30 L at 0 minutes to 150 L at 8 minutes. What is the rate of change of volume, in litres per minute?",
    answer: "15 L per minute", accept: ["15", "15 L/min"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "A student writes: \"The slope of the line through (2, 6) and (4, 14) is (4 - 2)/(14 - 6) = 2/8 = 1/4.\" Find the error and give the correct slope.",
    answer: "4", accept: ["The student divided the run by the rise (inverted fraction). Correct: slope = (14 - 6)/(4 - 2) = 8/2 = 4."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line passes through (0, -2) and (4, 6). State (a) both intercepts as ordered pairs and (b) the slope.",
    answer: "(a) y-intercept (0, -2); x-intercept (1, 0). (b) Slope 2", accept: ["(0, -2); (1, 0); 2", "(a) (0, -2) and (1, 0) (b) 2"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A bike rental's total cost graph passes through (0 hours, $12) and (4 hours, $36). (a) Find the hourly rate (the slope). (b) Write the equation for cost C after h hours. (c) What is the total cost at 9 hours?",
    answer: "(a) $6 per hour (b) C = 6h + 12 (c) $66", accept: ["(a) 6 (b) C = 6h + 12 (c) 66", "6; C = 6h + 12; $66"],
    hints: ["", "", ""],
  },
];
