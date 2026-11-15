// Quiz A - first attempt form
// CCSS HSG-SRT.A.1, HSG-SRT.A.2
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dilation centered at the origin with scale factor 3 sends point (2, 5) to what point?",
    answer: "(6, 15)", accept: ["6, 15", "(6,15)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A segment has length 8. It is dilated with scale factor 1/2. What is the length of its image?",
    answer: "4", accept: ["4 units"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A line passes through the center of a dilation. What does the dilation carry that line to?",
    choices: ["A parallel line that is different from it", "Itself - the same line", "A perpendicular line", "A circle"], answer: "Itself - the same line",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "How many pairs of congruent angles does the AA similarity criterion require?",
    choices: ["One pair", "Two pairs", "Three pairs", "No pairs - it uses sides only"], answer: "Two pairs",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A triangle has two angles measuring 65 degrees and 55 degrees. What does its third angle measure?",
    answer: "60 degrees", accept: ["60", "60 deg"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Two similar triangles: a side of length 6 in the first triangle corresponds to a side of length 9 in the second triangle. What is the scale factor from the first triangle to the second?",
    answer: "1.5", accept: ["k = 1.5", "3/2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A dilation centered at the origin with scale factor 1/4 sends point (8, 4) to what point?",
    answer: "(2, 1)", accept: ["2, 1", "(2,1)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben dilates point (3, 1) with center the origin and scale factor 2, and gets (3, 2). Find Ben's mistake: what is the correct image point?",
    answer: "(6, 2)", accept: ["6, 2", "(6,2)", "Ben multiplied only the y-coordinate by 2. Both coordinates are multiplied: (3 x 2, 1 x 2) = (6, 2)."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Triangle A has angles measuring 60 degrees and 50 degrees. Triangle B has angles measuring 60 degrees and 45 degrees. Are the two triangles similar? Answer yes or no.",
    answer: "No - not similar", accept: ["No", "no, not similar", "Not similar"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A dilation centered at the origin with scale factor 2 sends point (-1, 4) to what point? (b) A segment has length 10. It is dilated with scale factor 3. What is the length of its image?",
    answer: "(a) (-2, 8) (b) 30", accept: ["(-2, 8); 30", "-2, 8 and 30"],
    hints: ["", "", ""],
  },
];
