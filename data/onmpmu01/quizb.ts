// Quiz B - parallel retake form
// ON MPM2D Quadratic Relations I (A1.1-A2.2).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The lowest point on a parabola that opens upward is called the...",
    choices: ["Vertex", "Y-intercept", "Axis of symmetry"],
    answer: "Vertex",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A table shows x: 0, 1, 2, 3 and y: 1, 3, 9, 19. What is the constant second difference?",
    answer: "4", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What is the y-intercept of y = x^2 + 4x - 9?",
    answer: "-9", accept: ["-9"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is the vertex of y = (x + 1)^2 + 5? Give the coordinates.",
    answer: "(-1, 5)", accept: ["(-1,5)", "-1, 5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 2^-3 as a fraction in lowest terms.",
    answer: "1/8", accept: ["1/8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Compared with y = x^2, the graph of y = (x - 5)^2 is shifted...",
    choices: ["Right 5", "Left 5", "Down 5"],
    answer: "Right 5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "What are the zeros of y = (x + 2)(x - 3)? Give both values.",
    answer: "-2 and 3", accept: ["-2, 3", "3 and -2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar says the vertex of y = (x - 3)^2 - 6 is (-3, -6). (a) Is he right? Answer yes or no. (b) What is the correct vertex?",
    answer: "(a) No (b) (3, -6)",
    accept: ["No; (3, -6)", "(a) No (b) (3,-6)", "no - (3, -6)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the maximum value of y = -(x + 2)^2 + 20?",
    answer: "20", accept: ["20"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = 3(x + 5)^2 - 2: (a) What is the vertex? (b) What is the equation of the axis of symmetry?",
    answer: "(a) (-5, -2) (b) x = -5",
    accept: ["(-5, -2); x = -5", "(a) (-5,-2) (b) x=-5", "-5, -2 and x = -5"],
    hints: ["", "", ""],
  },
];
