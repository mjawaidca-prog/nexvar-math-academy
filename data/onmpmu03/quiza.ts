// Quiz A - first attempt form
// ON MPM2D Analytic Geometry (B2.1, B2.2, B2.3, B2.4, B3.3).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the midpoint of the segment joining (2, 5) and (8, 9)?",
    choices: ["(5, 7)", "(10, 14)", "(3, 2)"],
    answer: "(5, 7)",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the length of the segment joining (0, 0) and (5, 12).",
    answer: "13", accept: ["13 units"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the midpoint of the segment joining (-3, 4) and (5, -2). Give your answer as (x, y).",
    answer: "(1, 1)", accept: ["1, 1", "(1,1)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the radius of the circle x^2 + y^2 = 144.",
    answer: "12", accept: ["12 units"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which point lies on the circle x^2 + y^2 = 100?",
    choices: ["(10, 10)", "(6, 8)", "(4, 9)"],
    answer: "(6, 8)",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the length of the segment joining (1, 2) and (10, 14).",
    answer: "15", accept: ["15 units"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One endpoint of a segment is (1, 3) and the midpoint is (4, 5). Find the other endpoint. Give your answer as (x, y).",
    answer: "(7, 7)", accept: ["7, 7", "(7,7)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "Amara claims the point (8, 15) lies on the circle x^2 + y^2 = 289. (a) Is she correct? Answer yes or no. (b) What is the radius of the circle?",
    answer: "(a) Yes (b) 17",
    accept: ["yes; 17", "Yes - radius 17", "(a) Yes (b) 17"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "To verify that two diagonals bisect each other, a student first finds the midpoint of the diagonal from (0, 0) to (10, 6). Find that midpoint. Give your answer as (x, y).",
    answer: "(5, 3)", accept: ["5, 3", "(5,3)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Find the length of the segment joining (-2, -3) and (4, 5). (b) Find its midpoint, as (x, y).",
    answer: "(a) 10 (b) (1, 1)",
    accept: ["10; (1, 1)", "10 and (1,1)", "(a) 10 (b) 1, 1"],
    hints: ["", "", ""],
  },
];
