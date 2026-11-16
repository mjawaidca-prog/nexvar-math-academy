// Quiz A - first attempt form
// ON MPM2D The Sine and Cosine Laws (C3.1, C3.2, C3.3, C3.4).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which statement is the sine law for a triangle ABC?",
    choices: ["a / sin A = b / sin B = c / sin C", "c^2 = a^2 + b^2 - 2ab cos C", "A + B + C = 180 degrees"],
    answer: "a / sin A = b / sin B = c / sin C",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In an acute triangle, A = 44 degrees, a = 10.5 and B = 62 degrees. Find side b, to the nearest tenth.",
    answer: "13.3", accept: ["13.3 units", "about 13.3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Two sides of an acute triangle are 7 and 11 with included angle 58 degrees. Find the third side, to the nearest tenth.",
    answer: "9.4", accept: ["9.4 units", "about 9.4"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In an acute triangle, A = 44 degrees, a = 15 and b = 11. Find angle B, to the nearest tenth of a degree.",
    answer: "30.6 degrees", accept: ["30.6", "30.6°"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "An acute triangle has sides 9 and 12 meeting at an angle, and the side opposite that angle is 10. Find the angle, to the nearest tenth of a degree.",
    answer: "54.6 degrees", accept: ["54.6", "54.6°"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You know all three sides of an acute triangle and must find one of its angles. Which law do you use?",
    choices: ["The sine law, with no other information", "The cosine law, rearranged for the angle", "Neither law can find an angle"],
    answer: "The cosine law, rearranged for the angle",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A baseline of 40 m is measured on one bank of a river. The angles from its ends to a tree on the far bank are 62 degrees and 48 degrees. Find the distance from the 62-degree end of the baseline to the tree, to the nearest tenth of a metre.",
    answer: "31.6 m", accept: ["31.6", "31.6 metres"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two ships leave the same port. One sails 5.8 km, the other 9.3 km, and the angle between their straight courses is 81 degrees. How far apart are the ships, to the nearest tenth of a kilometre?",
    answer: "10.2 km", accept: ["10.2", "10.2 kilometres"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In an acute triangle, A = 48 degrees, a = 13 and B = 59 degrees. Find side b, to the nearest tenth.",
    answer: "15.0", accept: ["15", "15.0 units"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In an acute triangle, A = 36 degrees, B = 75 degrees and a = 8.4. (a) Find angle C, in degrees. (b) Find side b, to the nearest tenth.",
    answer: "(a) 69 degrees (b) 13.8",
    accept: ["69 degrees; 13.8", "(a) 69 (b) 13.8", "69 and 13.8"],
    hints: ["", "", ""],
  },
];
