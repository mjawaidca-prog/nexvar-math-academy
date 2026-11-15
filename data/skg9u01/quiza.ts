// Quiz A - first attempt form
// SK G9 SS9.1 circle properties (all four properties).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG9U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A segment from the centre of a circle to a point on the circle is a...",
    choices: ["Radius", "Diameter", "Chord"],
    answer: "Radius",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 11 cm. What is its diameter?",
    answer: "22 cm", accept: ["22"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A chord is 26 cm long. The perpendicular from the centre meets the chord. How long is each part of the chord?",
    answer: "13 cm", accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A circle has radius 25 cm. A chord's half-length is 24 cm. How far is the chord from the centre?",
    answer: "7 cm", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A central angle measures 88 degrees. Find the measure of an inscribed angle subtending the same arc.",
    answer: "44 degrees", accept: ["44", "44°"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "An inscribed angle measures 51 degrees. Find the measure of the central angle on the same arc.",
    answer: "102 degrees", accept: ["102", "102°"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "An angle inscribed in a semicircle measures...",
    choices: ["45 degrees", "90 degrees", "180 degrees"],
    answer: "90 degrees",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A central angle measures 60 degrees. Lee says the inscribed angle on the same arc must be 120 degrees. (a) Is Lee right? Answer yes or no. (b) What is the correct inscribed angle?",
    answer: "(a) No (b) 30 degrees",
    accept: ["no; 30 degrees", "No - the inscribed angle is 30 degrees", "(a) No (b) 30"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circle has radius 9 cm. An external point is 41 cm from the centre. Find the length of the tangent segment from the point to the circle.",
    answer: "40 cm", accept: ["40"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A chord of length 20 cm is split by the perpendicular from the centre. How long is each part? (b) The radius is 26 cm. How far is the chord from the centre?",
    answer: "(a) 10 cm (b) 24 cm",
    accept: ["10 cm; 24 cm", "10 and 24", "(a) 10 (b) 24"],
    hints: ["", "", ""],
  },
];
