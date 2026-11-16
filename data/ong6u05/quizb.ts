// Quiz B - second attempt form (parallel to Quiz A)
// ON G6 E1.2 building from views; numbered top views as in the lesson
// (back row first, front row last). No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG6U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A numbered top view (each number = cubes on that square; back row first, front row last). Back row: 3, 1. Front row: 1, 2. How many cubes are in the building in total?",
    answer: "7 cubes", accept: ["7", "seven cubes", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A side view column is 3 squares tall. What does that tell you about the stacks in that row of the building?",
    choices: [
      "The row has exactly 3 stacks",
      "Every stack in the row is 3 cubes",
      "The tallest stack in the row is 3 cubes",
    ],
    answer: "The tallest stack in the row is 3 cubes",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A numbered top view. Back row: 1, 1. Front row: 5, 2. How tall is the tallest stack in the building?",
    answer: "5 cubes", accept: ["5", "five cubes", "five"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 4, 1. Front row: 1, 2. In the front view, how many squares tall is the RIGHT column?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A building's numbered top view is: Back row: 1, 3. Front row: 1, 1. A student draws its front view as 2 squares wide, with the left column 1 square tall and the right column 3 squares tall. Is the student's front view correct?",
    choices: [
      "Yes, it matches the building",
      "No - the left column should be 3 squares tall",
      "No - the front view should be 1 square wide",
    ],
    answer: "Yes, it matches the building",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A building's front view shows its left column 5 squares tall. Its numbered top view has back-left 2, and the only other square in the left file is front-left. What must the front-left stack height be?",
    answer: "5", accept: ["5 cubes", "five"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 1, 1, 3. Front row: 2, 2, 1. How many cubes are in the building in total?",
    answer: "10 cubes", accept: ["10", "ten cubes", "ten"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A numbered top view (back row first, front row last). Back row: 2, 4. Front row: 1, 1. How many squares are in the front view of this building in total?",
    answer: "6 squares", accept: ["6", "six squares", "six"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A numbered top view (back row first, front row last). Back row: 1, 2. Front row: 2, 2. How many squares are in the SIDE view taken from the right side of the building?",
    choices: ["7 squares", "4 squares", "6 squares"],
    answer: "4 squares",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A numbered top view (back row first, front row last). Back row: 3, 1. Front row: 2, 4. (a) How many cubes are in the building in total? (b) How tall is the tallest stack?",
    answer: "(a) 10 cubes (b) 4 cubes",
    accept: ["10; 4", "(a) 10 (b) 4", "10 cubes and 4 cubes"],
    hints: ["", "", ""],
  },
];
