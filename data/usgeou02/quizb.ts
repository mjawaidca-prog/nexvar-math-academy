// Quiz B - parallel retake form
// CCSS HSG-CO.C.9, HSG-CO.C.10, HSG-CO.C.11
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two lines intersect. One angle measures 73 degrees. What is the measure of its vertical angle?",
    answer: "73 degrees", accept: ["73", "73 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two angles of a triangle measure 55 degrees and 65 degrees. What is the measure of the third angle?",
    answer: "60 degrees", accept: ["60", "60 deg"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "In a proof, the statement 'AD is congruent to AD' for a side shared by two triangles is justified by which reason?",
    choices: ["The definition of a midpoint", "The Reflexive Property", "The Linear Pair Postulate", "The ASA Congruence Theorem"], answer: "The Reflexive Property",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A midsegment joins the midpoints of two sides of a triangle. The third side measures 10 cm. How long is the midsegment?",
    answer: "5 cm", accept: ["5", "5 centimeters"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a parallelogram, one side measures 15 units. What is the length of the side opposite it?",
    answer: "15 units", accept: ["15", "15 units long"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Point S lies on the perpendicular bisector of segment EF. The distance from S to F is 8 cm. What is the distance from S to E?",
    answer: "8 cm", accept: ["8", "8 centimeters"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which statement is a converse stated for parallelograms?",
    choices: ["If both pairs of opposite sides of a quadrilateral are congruent, it is a parallelogram", "If a quadrilateral is a parallelogram, both pairs of opposite sides are congruent", "If a quadrilateral is a parallelogram, its opposite angles are congruent", "If a quadrilateral has one pair of parallel sides, it is a parallelogram"], answer: "If both pairs of opposite sides of a quadrilateral are congruent, it is a parallelogram",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"An angle measures 48 degrees, so its vertical angle measures 132 degrees.\" Find Ana's mistake: what is the correct measure of the vertical angle?",
    answer: "48 degrees", accept: ["48", "48 deg", "Ana computed the supplementary angle. Vertical angles are congruent, so the vertical angle measures 48 degrees."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two parallel lines are cut by a transversal. One alternate interior angle measures 91 degrees. What is the measure of the other alternate interior angle?",
    answer: "91 degrees", accept: ["91", "91 deg"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Two angles of a triangle measure 40 degrees and 110 degrees. What is the measure of the third angle? (b) A diagonal of a parallelogram measures 30 units. How long is each part of that diagonal?",
    answer: "(a) 30 degrees (b) 15 units", accept: ["30; 15", "30 degrees and 15 units"],
    hints: ["", "", ""],
  },
];
