// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U10-coordinate-geometry.md (outcomes AB-G5-5CG1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the ordered pair (7, 4), the number 7 tells you:",
    choices: ["The distance from the horizontal axis", "The distance from the vertical axis", "The distance from the top of the grid", "How far up the point is"], answer: "The distance from the vertical axis",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A point is 9 units from the vertical axis and 1 unit from the horizontal axis. Write its ordered pair.",
    answer: "(9, 1)", accept: ["(9,1)", "9, 1"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "On the zoo map (Giraffes (3, 5), Monkeys (6, 1), Bears (6, 5)), which animals are located at (6, 5)?",
    answer: "The bears", accept: ["Bears"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Describe the moves that plot the point (2, 8), starting from the origin.",
    answer: "Move 2 units right (across), then 8 units up", accept: ["2 right, then 8 up", "2 units right, then 8 units up"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A hiker stands at (1, 3) on a trail map. The lookout is at (5, 3). How many units to the right is the lookout from the hiker, and is the lookout higher, lower, or at the same height?",
    answer: "4 units to the right, at the same height", accept: ["4 units right; same height"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Using the zoo map (Giraffes (3, 5), Monkeys (6, 1), Bears (6, 5)), describe the location of the bears in relation to the giraffes, with unit counts.",
    answer: "The bears are 3 units to the right of the giraffes, at the same height", accept: ["3 units right, same height"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A rectangle has vertices (1, 4), (5, 4), (5, 9) and (1, 9). How long are its vertical sides, in grid units?",
    answer: "5 grid units", accept: ["5", "5 units"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom plots the point (6, 2) at the spot that is 2 units from the vertical axis and 6 units from the horizontal axis. Find Tom's mistake and describe the correct position of (6, 2).",
    answer: "Tom swapped the two distances; (6, 2) is 6 units from the vertical axis and 2 units from the horizontal axis", accept: ["Tom swapped the two distances - he plotted (2, 6) instead. The point (6, 2) is 6 units from the vertical axis and 2 units from the horizontal axis: far to the right and low on the grid.", "(6, 2): 6 right, 2 up - far right and low"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A robot starts at (2, 2) and follows this route: right 3, up 4, left 1. Write the robot's final coordinates.",
    answer: "(4, 6)", accept: ["(4,6)", "4, 6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "On a map, the library is at (2, 2) and the arena is at (8, 6). A path goes from the library straight RIGHT to (8, 2), then straight UP to the arena. How many grid units long is the whole path?",
    answer: "10 grid units", accept: ["10", "10 grid units (right leg 8 - 2 = 6; up leg 6 - 2 = 4; 6 + 4 = 10)"],
    hints: ["", "", ""],
  },
];
