// Quiz A - first attempt form
// ON G6 E1.2 building from views; numbered top views as in the lesson
// (back row first, front row last). No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG6U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A numbered top view (each number = cubes on that square; back row first, front row last). Back row: 1, 2. Front row: 2, 2. How many cubes are in the building in total?",
    answer: "7 cubes", accept: ["7", "seven cubes", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A front view column is 5 squares tall. What does that tell you about the stacks in that front-to-back file?",
    choices: [
      "The tallest stack in the file is 5 cubes",
      "Every stack in the file is 5 cubes",
      "The file has 5 stacks",
    ],
    answer: "The tallest stack in the file is 5 cubes",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A numbered top view. Back row: 2, 1. Front row: 1, 4. How tall is the tallest stack in the building?",
    answer: "4 cubes", accept: ["4", "four cubes", "four"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 1, 3. Front row: 2, 1. In the front view, how many squares tall is the LEFT column?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A building's numbered top view is: Back row: 2, 1. Front row: 2, 1. A student draws its front view as 2 squares wide, with the left column 2 squares tall and the right column 2 squares tall. Is the student's front view correct?",
    choices: [
      "No - the right column should be only 1 square tall",
      "Yes, it matches the building",
      "No - the front view should be 4 squares wide",
    ],
    answer: "No - the right column should be only 1 square tall",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A building's front view shows its right column 4 squares tall. Its numbered top view has front-right 2, and the only other square in the right file is back-right. What must the back-right stack height be?",
    answer: "4", accept: ["4 cubes", "four"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 2, 1, 2. Front row: 1, 3, 1. How many cubes are in the building in total?",
    answer: "10 cubes", accept: ["10", "ten cubes", "ten"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A numbered top view (back row first, front row last). Back row: 1, 2. Front row: 3, 2. How many squares are in the front view of this building in total?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A numbered top view (back row first, front row last). Back row: 3, 1. Front row: 1, 1. How many squares are in the SIDE view taken from the right side of the building?",
    choices: ["4 squares", "6 squares", "5 squares"],
    answer: "4 squares",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A numbered top view (back row first, front row last). Back row: 2, 3. Front row: 1, 2. (a) How many cubes are in the building in total? (b) How tall is the tallest stack?",
    answer: "(a) 8 cubes (b) 3 cubes",
    accept: ["8; 3", "(a) 8 (b) 3", "8 cubes and 3 cubes"],
    hints: ["", "", ""],
  },
];
