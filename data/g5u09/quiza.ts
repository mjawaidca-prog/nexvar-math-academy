// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U09-symmetry.md (outcomes AB-G5-5G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "How many lines of symmetry does a regular decagon (10 equal sides, 10 equal angles) have?",
    choices: ["5", "10", "20", "6"], answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A pinwheel has 3 identical blades, all curving the same way. What is its order of symmetry?",
    answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "An isosceles triangle is folded along the line from its top vertex to the midpoint of its base. Do the two halves match exactly? Answer Yes or No.",
    answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which of these has NO line of symmetry?",
    choices: ["The letter M", "The letter Z", "An isosceles triangle", "A square"], answer: "The letter Z",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A beadwork flower is built as a mirror image across a centre line. The left half of the flower uses 24 beads, not counting the beads that sit on the centre line itself. How many beads does the whole flower use, not counting the centre line?",
    answer: "48 beads", accept: ["48"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A rhombus (not a square) has diagonals of two different lengths. State (a) its number of lines of symmetry and (b) its order of symmetry.",
    answer: "(a) 2 lines (the two diagonals); (b) order 2", accept: ["2 lines; order 2", "2; 2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A regular polygon has 8 equal sides. Are the number of equal sides and the number of lines of symmetry the same number or different numbers? State both numbers.",
    answer: "The same number: 8 equal sides and 8 lines of symmetry", accept: ["Same - 8 and 8", "The same number, 8"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A teacher says: \"A circle has exactly 4 lines of symmetry - the vertical line, the horizontal line, and the two diagonals.\" Find the teacher's mistake.",
    answer: "A circle has infinitely many lines of symmetry", accept: ["The four named lines are only examples. ANY line through the circle's centre passes the fold test, so a circle has infinitely many lines of symmetry, not exactly 4.", "Infinitely many - any line through the centre works"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "The front outline of a tipi is a triangle with two equal sides and one different side. How many lines of symmetry does the outline have?",
    answer: "1",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A regular polygon has order of symmetry 9. (a) How many lines of symmetry does it have? (b) What is the smallest turn that makes it overlap itself?",
    answer: "(a) 9 lines of symmetry. (b) 40°", accept: ["9 lines; 40° (360° / 9)", "9; 40", "9 lines, smallest turn 40 degrees"],
    hints: ["", "", ""],
  },
];
