// Quiz B - parallel retake form
// MB G1 1.SS.4 "Compare 2-D shapes to parts of 3-D objects in the environment."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The flat top of a round dinner plate has a curved edge and no corners. Which 2-D shape matches the top of the plate?",
    choices: ["Square", "Triangle", "Circle"],
    answer: "Circle",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The flat front cover of a book has 4 sides and 4 corners, with two long sides and two short sides. Which 2-D shape matches the front cover?",
    answer: "Rectangle", accept: ["rectangle", "a rectangle"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A sandwich half at a picnic in Churchill has 3 sides and 3 corners. Which 2-D shape matches the sandwich half?",
    choices: ["Triangle", "Circle", "Square"],
    answer: "Triangle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A yield sign on a street in Brandon is shaped like a triangle. How many corners does the sign have?",
    answer: "3", accept: ["three", "3 corners"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A cracker has 4 sides that are all the same length and 4 corners. Which 2-D shape matches the cracker?",
    choices: ["Square", "Rectangle", "Circle"],
    answer: "Square",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "The flat front of a round wall clock has a curved edge and no corners. Which 2-D shape matches the front of the clock?",
    answer: "Circle", accept: ["circle", "a circle"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The flat front of a classroom door has 4 sides and 4 corners, and it is taller than it is wide. Which 2-D shape matches the front of the door?",
    choices: ["Triangle", "Circle", "Rectangle"],
    answer: "Rectangle",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The flat face of a toy block is a square. How many corners does that flat face have?",
    answer: "4", accept: ["four", "4 corners"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A sign on a road near Lake Winnipeg has 3 sides and 3 corners. Which 2-D shape matches the sign?",
    choices: ["Rectangle", "Triangle", "Square"],
    answer: "Triangle",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Mia says, 'A round clock face matches a square, because both of them hang on a wall.' Is Mia correct?",
    choices: [
      "Yes - things on the same wall match the same shape",
      "No - a clock face has a curved edge and no corners, and a square has 4 straight sides",
      "Yes - a clock face has 4 corners like a square",
    ],
    answer: "No - a clock face has a curved edge and no corners, and a square has 4 straight sides",
    hints: ["", "", ""],
  },
];
