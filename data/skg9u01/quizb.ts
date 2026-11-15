// Quiz B - parallel retake form
// SK G9 SS9.1 circle properties (all four properties).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG9U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A segment that joins two points on a circle and passes through the centre is a...",
    choices: ["Chord that is not a diameter", "Diameter", "Tangent"],
    answer: "Diameter",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 13 cm. What is its diameter?",
    answer: "26 cm", accept: ["26"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A chord is 18 cm long. The perpendicular from the centre meets the chord. How long is each part of the chord?",
    answer: "9 cm", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A circle has radius 20 cm. A chord's half-length is 16 cm. How far is the chord from the centre?",
    answer: "12 cm", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A central angle measures 74 degrees. Find the measure of an inscribed angle subtending the same arc.",
    answer: "37 degrees", accept: ["37", "37°"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "An inscribed angle measures 43 degrees. Find the measure of the central angle on the same arc.",
    answer: "86 degrees", accept: ["86", "86°"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "An inscribed angle of exactly 90 degrees tells you that the chord it stands on is...",
    choices: ["A radius", "A diameter", "A tangent"],
    answer: "A diameter",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: 'Every diameter is a chord, so every chord is a diameter.' (a) Is Mia right? Answer yes or no. (b) What extra fact makes a chord into a diameter?",
    answer: "(a) No (b) It passes through the centre",
    accept: ["no; it passes through the centre", "No - a diameter must pass through the centre", "(a) No (b) The centre"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circle has radius 12 cm. An external point is 37 cm from the centre. Find the length of the tangent segment from the point to the circle.",
    answer: "35 cm", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) An inscribed angle measures 62 degrees. Find the central angle on the same arc. (b) A tangent meets the radius at its point of tangency. What is the size of that angle?",
    answer: "(a) 124 degrees (b) 90 degrees",
    accept: ["124 degrees; 90 degrees", "124 and 90", "(a) 124 (b) 90"],
    hints: ["", "", ""],
  },
];
