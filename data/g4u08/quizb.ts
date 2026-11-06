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
      "Zoe says: \"A square is NOT a rhombus, because a rhombus slants and a square does not.\" Correct Zoe using the rhombus's property list.",
    answer: "A square IS a rhombus", accept: ["\"Slants\" is a look, not a property. The rhombus's list is: a parallelogram with all four sides equal. A square has two pairs of parallel sides and all four sides equal - it passes the whole list, so a square IS a rhombus (a special one, with right angles added).", "A square is a rhombus", "Yes - a square is a rhombus", "A square is a rhombus - it has all four sides equal"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A quadrilateral with sides 4 cm, 7 cm, 9 cm, 11 cm is flipped over. What are its side lengths after the flip?",
    answer: "4 cm, 7 cm, 9 cm, 11 cm", accept: ["Still 4 cm, 7 cm, 9 cm, 11 cm", "Unchanged: 4, 7, 9, 11"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has two pairs of parallel sides, four right angles, and sides 9 cm, 5 cm, 9 cm, 5 cm. Give its most special family name AND name one other family it belongs to.",
    answer: "Rectangle; it also belongs to the parallelogram family", accept: ["Most special name: rectangle. It also belongs to the parallelogram family (and the quadrilateral family).", "Rectangle; parallelogram", "Rectangle and parallelogram", "Rectangle - also a parallelogram"],
    hints: ["", "", ""],
  },
];
