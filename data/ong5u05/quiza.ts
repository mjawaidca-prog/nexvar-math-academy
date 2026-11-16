// Quiz A - first attempt form
// ON G5 E1.3 top, front and side views as text block grids. No hints in
// quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG5U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the side view of an object show?",
    choices: [
      "The shape you see looking straight at one side of the object",
      "The shape you see looking straight down on the object",
      "The inside of the object",
    ],
    answer: "The shape you see looking straight at one side of the object",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A front view is written as a block grid (X = filled square, . = empty square; rows from top to bottom). Row 1: X X . / Row 2: X X X. How many squares are in this front view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: X . . / Row 2: X X . / Row 3: X X X. Which column of the view is the tallest, and how tall is it?",
    choices: [
      "The middle column, 3 squares tall",
      "The left column, 3 squares tall",
      "The right column, 2 squares tall",
    ],
    answer: "The left column, 3 squares tall",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A top view is written as a block grid (X = a square the building stands on, . = empty; rows from top to bottom). Row 1: . X X / Row 2: X X . On how many squares does the building stand?",
    answer: "4 squares", accept: ["4", "four squares", "four"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "An object is a single cube tower 4 cubes tall and 1 cube wide. Which description matches its front view?",
    choices: [
      "A column of 4 squares stacked up, 1 square wide",
      "A row of 4 squares, 1 square tall",
      "A 2 by 2 block of squares",
    ],
    answer: "A column of 4 squares stacked up, 1 square wide",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A side view is written as a block grid (rows from top to bottom). Row 1: X . / Row 2: X X / Row 3: X X. How many squares are in this side view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "You draw a view of a barn in Thunder Bay. Your drawing shows how wide and how deep the barn is, but nothing about how tall it is. Which view did you draw?",
    choices: ["The front view", "The top view", "The side view"],
    answer: "The top view",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: . X / Row 2: X X / Row 3: X X. How many squares are in this front view in total?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "An object's top view covers 6 squares in a single row. Its front view is 6 squares wide and 2 squares tall. How many cubes tall is the object?",
    answer: "2 cubes", accept: ["2", "two cubes", "two"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: X X . / Row 2: X X X. (a) How many columns does this front view have? (b) How many squares tall is the right column?",
    answer: "(a) 3 columns (b) 1 square",
    accept: ["3; 1", "(a) 3 (b) 1", "3 columns and 1 square"],
    hints: ["", "", ""],
  },
];
