// Quiz B - parallel retake form
// MB G6 6.SS.7 "Perform a combination of successive transformations of
// 2-D shapes to create a design, and identify and describe the
// transformations." Also serves 6.SS.6.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG6U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a rotation of a shape on a grid?",
    choices: [
      "A flip over a mirror line",
      "A turn around a centre point",
      "A slide to a new position",
    ],
    answer: "A turn around a centre point",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (1, 6). Translate it right 5 and down 2. What is its new position? Write it as (x, y).",
    answer: "(6, 4)", accept: ["(6,4)", "6, 4", "x = 6, y = 4"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (2, 5). Reflect it over the vertical line x = 4. What is its new position? Write it as (x, y).",
    answer: "(6, 5)", accept: ["(6,5)", "6, 5", "x = 6, y = 5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "On a grid from 0 to 10, one vertex of a design is at (8, 3). Reflect it over the horizontal line y = 6. What is its new position?",
    choices: ["(3, 8)", "(8, 6)", "(6, 3)", "(8, 9)"],
    answer: "(8, 9)",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (4, 4). First translate it up 3, then reflect the result over the horizontal line y = 5. What is its final position? Write it as (x, y).",
    answer: "(4, 3)", accept: ["(4,3)", "4, 3", "x = 4, y = 3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "On a grid from 0 to 10, a design has a vertex V at (5, 5) and a vertex P at (7, 5). Rotate P 180 degrees around V. What is the new position of P? Write it as (x, y).",
    answer: "(3, 5)", accept: ["(3,5)", "3, 5", "x = 3, y = 5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "On a grid from 0 to 10, a vertex moves from (5, 5) to (2, 1) in ONE translation. Which translation is it?",
    choices: [
      "Left 3 and down 4",
      "Right 3 and down 4",
      "Left 4 and down 3",
      "Left 3 and up 4",
    ],
    answer: "Left 3 and down 4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, a triangle has vertices A(3, 3), B(6, 3) and C(3, 6). First reflect the triangle over the vertical line x = 5, then translate the result down 2. What is the final position of vertex C? Write it as (x, y).",
    answer: "(7, 4)", accept: ["(7,4)", "7, 4", "x = 7, y = 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Sana says: translating the point (2, 7) right 3 and up 1 gives (5, 8). Is Sana correct?",
    choices: [
      "No - the translation gives (5, 7)",
      "Yes - x becomes 2 + 3 = 5 and y becomes 7 + 1 = 8",
      "No - the translation gives (6, 8)",
    ],
    answer: "Yes - x becomes 2 + 3 = 5 and y becomes 7 + 1 = 8",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, one vertex of a design is at (1, 4). First reflect it over the vertical line x = 3, then translate the result up 2. What is its final position?",
    choices: ["(5, 4)", "(1, 6)", "(5, 6)", "(3, 6)"],
    answer: "(5, 6)",
    hints: ["", "", ""],
  },
];
