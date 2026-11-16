// Quiz B - parallel retake form
// ON MPM2D Analytic Geometry (B2.1, B2.2, B2.3, B2.4, B3.3).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the midpoint of the segment joining (1, 3) and (7, 11)?",
    choices: ["(8, 14)", "(3, 4)", "(4, 7)"],
    answer: "(4, 7)",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the length of the segment joining (0, 0) and (8, 15).",
    answer: "17", accept: ["17 units"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the midpoint of the segment joining (-5, 1) and (3, 7). Give your answer as (x, y).",
    answer: "(-1, 4)", accept: ["-1, 4", "(-1,4)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the radius of the circle x^2 + y^2 = 81.",
    answer: "9", accept: ["9 units"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which point lies on the circle x^2 + y^2 = 169?",
    choices: ["(5, 12)", "(13, 13)", "(6, 11)"],
    answer: "(5, 12)",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the length of the segment joining (3, 2) and (11, 17).",
    answer: "17", accept: ["17 units"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One endpoint of a segment is (2, 6) and the midpoint is (5, 4). Find the other endpoint. Give your answer as (x, y).",
    answer: "(8, 2)", accept: ["8, 2", "(8,2)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "Lena claims the point (9, 12) lies on the circle x^2 + y^2 = 225. (a) Is she correct? Answer yes or no. (b) What is the radius of the circle?",
    answer: "(a) Yes (b) 15",
    accept: ["yes; 15", "Yes - radius 15", "(a) Yes (b) 15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "To verify that two diagonals bisect each other, a student first finds the midpoint of the diagonal from (2, 2) to (12, 8). Find that midpoint. Give your answer as (x, y).",
    answer: "(7, 5)", accept: ["7, 5", "(7,5)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Find the length of the segment joining (-1, -2) and (7, 4). (b) Find its midpoint, as (x, y).",
    answer: "(a) 10 (b) (3, 1)",
    accept: ["10; (3, 1)", "10 and (3,1)", "(a) 10 (b) 3, 1"],
    hints: ["", "", ""],
  },
];
