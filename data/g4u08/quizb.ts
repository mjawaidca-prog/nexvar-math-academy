// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G4U08-shape-properties.md (outcome AB-G4-4G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 8 cm, 6 cm, 8 cm. Which sides are equal in length?",
    answer: "The two sides measuring 8 cm", accept: ["The two 8 cm sides (the first and third sides; the 6 cm side matches nothing)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 4 cm, 7 cm, 9 cm. What is its side name?",
    answer: "Scalene",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A triangle has angles 120°, 25°, 35°. Its angle name is:",
    choices: ["Acute triangle", "Right triangle", "Obtuse triangle", "Equilateral triangle"], answer: "Obtuse triangle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "True or false: every parallelogram is a rectangle. Give the property reason.",
    answer: "False", accept: ["False. A rectangle must have four right angles; a parallelogram needs only two pairs of parallel sides. A slanted parallelogram with no right angles is a parallelogram but not a rectangle."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A quadrilateral has two pairs of parallel sides, sides 9 cm, 5 cm, 9 cm, 5 cm, and no right angles. What is its most special family name?",
    answer: "Parallelogram",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "One angle on a straight line measures 96°. Find its partner on the line.",
    answer: "84°",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Are 28° and 62° complementary, supplementary, or neither? Show the sum.",
    answer: "Complementary: 28 + 62 = 90°", accept: ["Complementary"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Raj says 45° and 45° are supplementary \"because there are two of them.\" Show the sum, explain Raj's mistake, and give the correct name for this pair.",
    answer: "Complementary", accept: ["45 + 45 = 90°, not 180°. Supplementary pairs must compose exactly 180°; the NUMBER of angles (two) is not the test - the SUM is. This pair composes 90°, so the angles are complementary."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two angles together fill the corner of a page exactly (a right angle). One of them measures 41°. How big is the other angle?",
    answer: "49°",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A triangle with sides 5 cm, 6 cm, 7 cm is flipped over (reflected). What are its side lengths after the flip, and what is its side name - before and after?",
    answer: "Still 5 cm, 6 cm, 7 cm; scalene before and after", accept: ["After the flip the sides are still 5 cm, 6 cm, 7 cm - flips never change lengths. The side name is scalene (no sides equal), and it stays scalene after the flip."],
    hints: ["", "", ""],
  },
];
