// Quiz B - parallel retake form
// ON MPM2D The Sine and Cosine Laws (C3.1, C3.2, C3.3, C3.4).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which statement is the cosine law for side c, opposite angle C?",
    choices: ["c / sin C = a / sin A", "A + B + C = 180 degrees", "c^2 = a^2 + b^2 - 2ab cos C"],
    answer: "c^2 = a^2 + b^2 - 2ab cos C",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In an acute triangle, A = 52 degrees, a = 16 and B = 57 degrees. Find side b, to the nearest tenth.",
    answer: "17.0", accept: ["17", "17.0 units"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Two sides of an acute triangle are 5.5 and 9 with included angle 64 degrees. Find the third side, to the nearest tenth.",
    answer: "8.2", accept: ["8.2 units", "about 8.2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In an acute triangle, A = 38 degrees, a = 17 and b = 10. Find angle B, to the nearest tenth of a degree.",
    answer: "21.2 degrees", accept: ["21.2", "21.2°"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "An acute triangle has sides 6 and 9 meeting at an angle, and the side opposite that angle is 7. Find the angle, to the nearest tenth of a degree.",
    answer: "51.0 degrees", accept: ["51.0", "51", "51.0°"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You know two angles of an acute triangle and one side, and must find another side. Which law do you use?",
    choices: ["The cosine law", "The sine law", "Neither law can find a side"],
    answer: "The sine law",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A baseline of 55 m is measured on one bank of a river. The angles from its ends to a dock on the far bank are 58 degrees and 56 degrees. Find the distance from the 58-degree end of the baseline to the dock, to the nearest tenth of a metre.",
    answer: "49.9 m", accept: ["49.9", "49.9 metres"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two hikers leave the same trailhead near Sudbury. One walks 7.5 km, the other 5.5 km, and the angle between their straight paths is 59 degrees. How far apart are the hikers, to the nearest tenth of a kilometre?",
    answer: "6.6 km", accept: ["6.6", "6.6 kilometres"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In an acute triangle, A = 57 degrees, a = 14.2 and B = 49 degrees. Find side b, to the nearest tenth.",
    answer: "12.8", accept: ["12.8 units", "about 12.8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In an acute triangle, A = 52 degrees, B = 57 degrees and a = 16. (a) Find angle C, in degrees. (b) Find side c, to the nearest tenth.",
    answer: "(a) 71 degrees (b) 19.2",
    accept: ["71 degrees; 19.2", "(a) 71 (b) 19.2", "71 and 19.2"],
    hints: ["", "", ""],
  },
];
