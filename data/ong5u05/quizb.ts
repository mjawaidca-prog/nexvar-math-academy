// Quiz B - second attempt form (parallel to Quiz A)
// ON G5 E1.3 top, front and side views as text block grids. No hints in
// quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG5U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the front view of an object show?",
    choices: [
      "The shape you see looking straight down on the object",
      "The shape you see looking straight at the front of the object",
      "Only the back of the object",
    ],
    answer: "The shape you see looking straight at the front of the object",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A front view is written as a block grid (X = filled square, . = empty square; rows from top to bottom). Row 1: . X X / Row 2: X X X. How many squares are in this front view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: . X . / Row 2: . X X / Row 3: X X X. Which column of the view is the tallest, and how tall is it?",
    choices: [
      "The left column, 3 squares tall",
      "The right column, 2 squares tall",
      "The middle column, 3 squares tall",
    ],
    answer: "The middle column, 3 squares tall",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A top view is written as a block grid (X = a square the building stands on, . = empty; rows from top to bottom). Row 1: X . X / Row 2: X X X. On how many squares does the building stand?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "An object is 2 cubes wide, 1 cube deep and 2 cubes tall, like a flat wall. Which description matches its front view?",
    choices: [
      "A 2 by 2 block: 2 squares wide and 2 squares tall",
      "A single row of 2 squares",
      "A column of 2 squares, 1 square wide",
    ],
    answer: "A 2 by 2 block: 2 squares wide and 2 squares tall",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A side view is written as a block grid (rows from top to bottom). Row 1: . . X / Row 2: X . X / Row 3: X X X. How many squares are in this side view?",
    answer: "6 squares", accept: ["6", "six squares", "six"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "You draw a view of a hockey arena in Sudbury. Your drawing shows how deep and how tall the arena is from one end, but nothing about how wide it is. Which view did you draw?",
    choices: ["The top view", "The front view", "The side view"],
    answer: "The side view",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: X X X / Row 2: X . X / Row 3: X . X. How many squares are in this front view in total?",
    answer: "7 squares", accept: ["7", "seven squares", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "An object's top view covers a 3 by 2 block of 6 squares. Its front view is 3 squares wide and 4 squares tall. How many cubes tall is the object?",
    answer: "4 cubes", accept: ["4", "four cubes", "four"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: X . X / Row 2: X X X / Row 3: X X X. (a) How many columns does this front view have? (b) How many squares tall is the middle column?",
    answer: "(a) 3 columns (b) 2 squares",
    accept: ["3; 2", "(a) 3 (b) 2", "3 columns and 2 squares"],
    hints: ["", "", ""],
  },
];
