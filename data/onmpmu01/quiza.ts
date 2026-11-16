// Quiz A - first attempt form
// ON MPM2D Quadratic Relations I (A1.1-A2.2).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The vertical line through the vertex of a parabola, splitting it into two mirror halves, is called the...",
    choices: ["Axis of symmetry", "Y-intercept", "Zero"],
    answer: "Axis of symmetry",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A table shows x: 0, 1, 2, 3 and y: 3, 4, 7, 12. What is the constant second difference?",
    answer: "2", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What is the y-intercept of y = x^2 - 5x + 6?",
    answer: "6", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is the vertex of y = (x - 3)^2 - 4? Give the coordinates.",
    answer: "(3, -4)", accept: ["(3,-4)", "3, -4"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 2^-2 as a fraction in lowest terms.",
    answer: "1/4", accept: ["1/4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Compared with y = x^2, the graph of y = x^2 - 8 is shifted...",
    choices: ["Down 8", "Left 8", "Right 8"],
    answer: "Down 8",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "What are the zeros of y = (x - 1)(x - 6)? Give both values.",
    answer: "1 and 6", accept: ["1, 6", "6 and 1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ruth says the vertex of y = (x + 2)^2 + 1 is (2, 1). (a) Is she right? Answer yes or no. (b) What is the correct vertex?",
    answer: "(a) No (b) (-2, 1)",
    accept: ["No; (-2, 1)", "(a) No (b) (-2,1)", "no - (-2, 1)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the maximum value of y = -(x - 5)^2 + 12?",
    answer: "12", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = 2(x - 4)^2 + 3: (a) What is the vertex? (b) What is the equation of the axis of symmetry?",
    answer: "(a) (4, 3) (b) x = 4",
    accept: ["(4, 3); x = 4", "(a) (4,3) (b) x=4", "4, 3 and x = 4"],
    hints: ["", "", ""],
  },
];
