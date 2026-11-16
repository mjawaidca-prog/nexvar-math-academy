// Quiz A - first attempt form
// MB G1 1.SS.4 "Compare 2-D shapes to parts of 3-D objects in the environment."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The flat front of a clock has a curved edge and no corners. Which 2-D shape matches the front of the clock?",
    choices: ["Circle", "Square", "Triangle"],
    answer: "Circle",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The flat front of a door has 4 sides and 4 corners, with two long sides and two short sides. Which 2-D shape matches the front of the door?",
    answer: "Rectangle", accept: ["rectangle", "a rectangle"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A road sign near Winnipeg has 3 sides and 3 corners. Which 2-D shape matches the sign?",
    choices: ["Square", "Triangle", "Circle"],
    answer: "Triangle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A square floor tile has sides that are all the same length. How many corners does the tile have?",
    answer: "4", accept: ["four", "4 corners"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A classroom window has 4 sides that are all the same length and 4 corners. Which 2-D shape matches the window?",
    choices: ["Rectangle", "Triangle", "Square"],
    answer: "Square",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A sandwich is cut from one corner straight across to the opposite corner. Each piece has 3 sides and 3 corners. Which 2-D shape is each piece?",
    answer: "Triangle", accept: ["triangle", "a triangle"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The flat front of a picture frame has 4 sides and 4 corners, and its top side is longer than its side going down. Which 2-D shape matches the front of the frame?",
    choices: ["Circle", "Rectangle", "Triangle"],
    answer: "Rectangle",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The flat end of a soup can has a curved edge and 0 corners. How many straight sides does the 2-D shape that matches the end of the can have?",
    answer: "0", accept: ["zero", "0 straight sides", "none"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Lena looks down at the flat top of a round plate. Which 2-D shape matches the top of the plate?",
    choices: ["Square", "Circle", "Rectangle"],
    answer: "Circle",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Sam holds a card with 4 equal sides and 4 corners. He flips the card over and says, 'Now it matches a triangle.' Is Sam correct?",
    choices: [
      "Yes - flipping a card changes it into a new shape",
      "No - the card still has 4 equal sides and 4 corners",
      "Yes - flipped cards always match triangles",
    ],
    answer: "No - the card still has 4 equal sides and 4 corners",
    hints: ["", "", ""],
  },
];
