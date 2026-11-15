// Quiz A - first attempt form
// CCSS HSG-CO.C.9, HSG-CO.C.10, HSG-CO.C.11
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two lines intersect. One angle measures 88 degrees. What is the measure of its vertical angle?",
    answer: "88 degrees", accept: ["88", "88 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two angles of a triangle measure 70 degrees and 45 degrees. What is the measure of the third angle?",
    answer: "65 degrees", accept: ["65", "65 deg"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Angles P and Q form a linear pair. The statement 'angle P and angle Q are supplementary' in a proof is justified by which reason?",
    choices: ["The Vertical Angles Theorem", "CPCTC", "The Linear Pair Postulate", "The Midsegment Theorem"], answer: "The Linear Pair Postulate",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A midsegment joins the midpoints of two sides of a triangle. The third side measures 16 cm. How long is the midsegment?",
    answer: "8 cm", accept: ["8", "8 centimeters"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a parallelogram, one side measures 11 units. What is the length of the side opposite it?",
    answer: "11 units", accept: ["11", "11 units long"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Point R lies on the perpendicular bisector of segment CD. The distance from R to C is 12 cm. What is the distance from R to D?",
    answer: "12 cm", accept: ["12", "12 centimeters"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which statement is a converse stated for parallelograms?",
    choices: ["If a quadrilateral is a parallelogram, its diagonals bisect each other", "If the diagonals of a quadrilateral bisect each other, it is a parallelogram", "If a quadrilateral is a parallelogram, its opposite sides are congruent", "If a quadrilateral has four sides, it is a parallelogram"], answer: "If the diagonals of a quadrilateral bisect each other, it is a parallelogram",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"In a parallelogram, the angle consecutive to a 60 degree angle also measures 60 degrees, because angles in a parallelogram are congruent.\" Find Tom's mistake: what is the correct measure of the consecutive angle?",
    answer: "120 degrees", accept: ["120", "120 deg", "Tom used the opposite-angle rule. Consecutive angles are supplementary: 180 - 60 = 120 degrees."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two parallel lines are cut by a transversal. One alternate interior angle measures 104 degrees. What is the measure of the other alternate interior angle?",
    answer: "104 degrees", accept: ["104", "104 deg"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Two angles of a triangle measure 35 degrees and 95 degrees. What is the measure of the third angle? (b) A diagonal of a parallelogram measures 24 units. How long is each part of that diagonal?",
    answer: "(a) 50 degrees (b) 12 units", accept: ["50; 12", "50 degrees and 12 units"],
    hints: ["", "", ""],
  },
];
