// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U10-coordinate-geometry.md (outcomes AB-G5-5CG1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the ordered pair (3, 9), the number 9 tells you:",
    choices: ["The distance from the vertical axis", "How far right the point is", "The distance from the horizontal axis", "The first move in plotting"], answer: "The distance from the horizontal axis",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A point is 2 units from the vertical axis and 10 units from the horizontal axis. Write its ordered pair.",
    answer: "(2, 10)", accept: ["(2,10)", "2, 10"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "On the market map (Apples (4, 2), Bread (8, 6), Cheese (4, 6)), which stall is located at (4, 6)?",
    answer: "The cheese stall", accept: ["Cheese", "Cheese stall"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Describe the moves that plot the point (8, 1), starting from the origin.",
    answer: "Move 8 units right (across), then 1 unit up", accept: ["8 right, then 1 up", "8 units right, then 1 unit up"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A cyclist is at (6, 7) on a map. The bridge is at (6, 2). How many units straight down is the bridge from the cyclist, and is the bridge to the left, to the right, or in the same column?",
    answer: "5 units straight down, in the same column", accept: ["5 units down; same column"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Using the market map (Apples (4, 2), Bread (8, 6), Cheese (4, 6)), describe the location of the cheese stall in relation to the apples, with unit counts.",
    answer: "The cheese stall is directly above the apples, 4 units up", accept: ["The cheese stall is directly above the apples, 4 units up, at the same distance from the vertical axis", "Directly above, 4 units up"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A triangle has vertices (2, 1), (7, 1) and (2, 5). How long is the side along the bottom, from (2, 1) to (7, 1), in grid units?",
    answer: "5 grid units", accept: ["5", "5 units"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"The point (1, 7) sits low on the grid, near the horizontal axis, because its first number, 1, is so small.\" Find Ana's mistake and describe the point's correct position.",
    answer: "Ana read height from the first number; (1, 7) sits high on the grid, near the left", accept: ["Ana's mistake is reading height from the first number. The first number (1) is the distance from the VERTICAL axis - it says the point is near the LEFT side of the grid. Height comes from the second number: (1, 7) is 7 units from the horizontal axis, so the point sits HIGH on the grid, near the left.", "(1, 7): 1 from the vertical axis (left), 7 from the horizontal axis (high)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A game piece starts at (5, 1) and follows this route: up 5, right 2, down 1. Write the game piece's final coordinates.",
    answer: "(7, 5)", accept: ["(7,5)", "7, 5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "On a map, home is at (1, 8) and the park is at (6, 3). A path goes from home straight DOWN to (1, 3), then straight RIGHT to the park. How many grid units long is the whole path?",
    answer: "10 grid units", accept: ["10", "10 grid units (down leg 8 - 3 = 5; right leg 6 - 1 = 5; 5 + 5 = 10)"],
    hints: ["", "", ""],
  },
];
