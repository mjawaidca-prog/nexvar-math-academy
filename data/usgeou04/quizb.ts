// Quiz B - parallel retake form
// CCSS HSG-SRT.A.1, HSG-SRT.A.2
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dilation centered at the origin with scale factor 2 sends point (1, 7) to what point?",
    answer: "(2, 14)", accept: ["2, 14", "(2,14)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A segment has length 9. It is dilated with scale factor 3. What is the length of its image?",
    answer: "27", accept: ["27 units"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A line does NOT pass through the center of a dilation. What does the dilation carry that line to?",
    choices: ["Itself - the same line", "A perpendicular line", "A parallel line", "A single point"], answer: "A parallel line",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which statement defines similar figures?",
    choices: [
      "One figure can be carried onto the other by a sequence of rigid motions and dilations",
      "The two figures have the same area",
      "The two figures have the same perimeter",
      "One figure can be carried onto the other by a translation only",
    ], answer: "One figure can be carried onto the other by a sequence of rigid motions and dilations",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A triangle has two angles measuring 40 degrees and 75 degrees. What does its third angle measure?",
    answer: "65 degrees", accept: ["65", "65 deg"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Two similar triangles: a side of length 8 in the first triangle corresponds to a side of length 2 in the second triangle. What is the scale factor from the first triangle to the second?",
    answer: "0.25", accept: ["k = 0.25", "1/4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A dilation centered at the origin with scale factor 1/2 sends point (6, 10) to what point?",
    answer: "(3, 5)", accept: ["3, 5", "(3,5)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana dilates point (4, 2) with center the origin and scale factor 3, and gets (12, 2). Find Ana's mistake: what is the correct image point?",
    answer: "(12, 6)", accept: ["12, 6", "(12,6)", "Ana multiplied only the x-coordinate by 3. Both coordinates are multiplied: (4 x 3, 2 x 3) = (12, 6)."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Triangle A has angles measuring 45 degrees and 85 degrees. Triangle B has angles measuring 45 degrees and 85 degrees. Are the two triangles similar? Answer yes or no, and name the criterion if yes.",
    answer: "Yes - similar by AA", accept: ["Yes", "yes, similar by AA", "Yes, by AA"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A dilation centered at the origin with scale factor 3 sends point (5, 3) to what point? (b) A segment has length 14. It is dilated with scale factor 1/2. What is the length of its image?",
    answer: "(a) (15, 9) (b) 7", accept: ["(15, 9); 7", "15, 9 and 7"],
    hints: ["", "", ""],
  },
];
