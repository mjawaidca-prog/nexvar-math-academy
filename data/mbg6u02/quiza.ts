// Quiz A - first attempt form
// MB G6 6.SS.7 "Perform a combination of successive transformations of
// 2-D shapes to create a design, and identify and describe the
// transformations." Also serves 6.SS.6.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG6U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a reflection of a shape on a grid?",
    choices: [
      "A flip over a mirror line",
      "A slide to a new position",
      "A turn around a centre point",
    ],
    answer: "A flip over a mirror line",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (3, 1). Translate it right 2 and up 4. What is its new position? Write it as (x, y).",
    answer: "(5, 5)", accept: ["(5,5)", "5, 5", "x = 5, y = 5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (7, 4). Reflect it over the vertical line x = 6. What is its new position? Write it as (x, y).",
    answer: "(5, 4)", accept: ["(5,4)", "5, 4", "x = 5, y = 4"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "On a grid from 0 to 10, one vertex of a design is at (2, 6). Reflect it over the horizontal line y = 4. What is its new position?",
    choices: ["(2, 2)", "(6, 2)", "(2, 6)", "(4, 4)"],
    answer: "(2, 2)",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (2, 2). First translate it right 3, then reflect the result over the vertical line x = 7. What is its final position? Write it as (x, y).",
    answer: "(9, 2)", accept: ["(9,2)", "9, 2", "x = 9, y = 2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "On a grid from 0 to 10, a design has a vertex V at (4, 3) and a vertex P at (4, 5). Rotate P 90 degrees clockwise around V. What is the new position of P? Write it as (x, y).",
    answer: "(6, 3)", accept: ["(6,3)", "6, 3", "x = 6, y = 3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "On a grid from 0 to 10, a vertex moves from (1, 1) to (4, 6) in ONE translation. Which translation is it?",
    choices: [
      "Right 5 and up 3",
      "Left 3 and up 5",
      "Right 3 and up 5",
      "Right 3 and down 5",
    ],
    answer: "Right 3 and up 5",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, a triangle has vertices A(1, 1), B(4, 1) and C(1, 4). First translate the triangle right 2, then reflect the result over the horizontal line y = 3. What is the final position of vertex B? Write it as (x, y).",
    answer: "(6, 5)", accept: ["(6,5)", "6, 5", "x = 6, y = 5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Ravi says: reflecting the point (5, 3) over the vertical line x = 4 gives (3, 3). Is Ravi correct?",
    choices: [
      "No - the reflection is (5, 5)",
      "No - a reflection never changes the x-coordinate",
      "Yes - over x = 4, x becomes 8 - 5 = 3 and y stays 3",
    ],
    answer: "Yes - over x = 4, x becomes 8 - 5 = 3 and y stays 3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, one vertex of a design is at (6, 2). First translate it left 3, then reflect the result over the horizontal line y = 4. What is its final position?",
    choices: ["(3, 2)", "(3, 6)", "(9, 6)", "(6, 6)"],
    answer: "(3, 6)",
    hints: ["", "", ""],
  },
];
