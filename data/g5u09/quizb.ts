// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U09-symmetry.md (outcomes AB-G5-5G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A regular polygon has 11 equal sides and 11 equal angles. How many lines of symmetry does it have?",
    choices: ["11", "5", "22", "1"], answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A windmill has 4 identical blades. What is its order of symmetry?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A scalene triangle (all three sides different lengths) is folded along a line from one vertex to the opposite side. Do the two halves match exactly? Answer Yes or No.",
    answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which of these has NO line of symmetry?",
    choices: ["The letter T", "The letter S", "An equilateral triangle", "A heart shape"], answer: "The letter S",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A quilt block is symmetric about its vertical line. The right half of the block uses 17 fabric pieces, not counting pieces on the centre line. How many fabric pieces does the whole block use, not counting the centre line?",
    answer: "34 pieces", accept: ["34"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A slanted parallelogram has no right angles, and its neighbouring sides have different lengths. State (a) its number of lines of symmetry and (b) its order of symmetry.",
    answer: "(a) 0 lines of symmetry; (b) order 2", accept: ["0 lines; order 2", "0; 2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A regular polygon has 6 equal angles. Are the number of equal angles and the number of lines of symmetry the same number or different numbers? State both numbers.",
    answer: "The same number: 6 equal angles and 6 lines of symmetry", accept: ["Same - 6 and 6", "The same number, 6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"A circle has exactly 2 lines of symmetry - the vertical line and the horizontal line through its centre.\" Find Maya's mistake.",
    answer: "A circle has infinitely many lines of symmetry", accept: ["The two named lines are only examples. ANY line through the circle's centre passes the fold test, so a circle has infinitely many lines of symmetry, not exactly 2.", "Infinitely many - any line through the centre works"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A woven basket pattern is built from rectangles that are longer than they are wide. How many lines of symmetry does each rectangle in the pattern have?",
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A regular polygon has 12 lines of symmetry. (a) What is its order of symmetry? (b) What is the smallest turn that makes it overlap itself?",
    answer: "(a) Order 12. (b) 30°", accept: ["Order 12; 30° (360° / 12)", "12; 30", "Order 12, smallest turn 30 degrees"],
    hints: ["", "", ""],
  },
];
