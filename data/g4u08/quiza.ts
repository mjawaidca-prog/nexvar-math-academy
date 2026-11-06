// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U08-shape-properties.md (outcome AB-G4-4G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A quadrilateral's sides are listed in order around the shape: 5 cm, 3 cm, 5 cm, 3 cm. Which sides are equal in length?",
    answer: "Side 1 and side 3 (the two 5 cm sides) are equal, and side 2 and side 4 (the two 3 cm sides) are equal", accept: ["The two 5 cm sides are equal and the two 3 cm sides are equal - two pairs of equal opposite sides", "The two 5 cm sides and the two 3 cm sides", "Two pairs: sides 1 and 3 (5 cm), sides 2 and 4 (3 cm)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 6 cm, 6 cm, 10 cm. What is its side name?",
    answer: "Isosceles",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A triangle has angles 90°, 30°, 60°. Its angle name is:",
    choices: ["Acute triangle", "Right triangle", "Obtuse triangle", "Scalene triangle"], answer: "Right triangle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "True or false: every square is a parallelogram. Give the property reason.",
    answer: "True", accept: ["True. A parallelogram needs two pairs of parallel sides (with opposite sides equal). A square has both parallel pairs and equal opposite sides, so it passes the parallelogram's whole list."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A quadrilateral has four right angles and all four sides measuring 8 cm. What is its most special family name?",
    answer: "Square",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "One angle measures 37°. Find its complementary partner.",
    answer: "53°",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Are 64° and 116° complementary, supplementary, or neither? Show the sum.",
    answer: "Supplementary: 64 + 116 = 180°", accept: ["Supplementary"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim says: \"A rectangle is NOT a parallelogram, because a parallelogram slants and a rectangle does not.\" Correct Kim using the parallelogram's property list.",
    answer: "A rectangle IS a parallelogram", accept: ["\"Slants\" is a look, not a property. The parallelogram's list is: two pairs of parallel sides, opposite sides equal. A rectangle has two pairs of parallel sides and opposite sides equal - it passes the whole list, so a rectangle IS a parallelogram (a special one, with right angles added).", "A rectangle is a parallelogram", "Yes - a rectangle is a parallelogram", "A rectangle is a parallelogram - it has two pairs of parallel sides"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A triangle with sides 6 cm, 8 cm, 9 cm is turned (rotated) on the desk. What are its side lengths after the turn?",
    answer: "6 cm, 8 cm, 9 cm", accept: ["Still 6 cm, 8 cm, 9 cm", "6, 8, 9 - unchanged"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has two pairs of parallel sides, all four sides equal in length, and no right angles. Give its most special family name AND name one other family it belongs to.",
    answer: "Rhombus; it also belongs to the parallelogram family", accept: ["Most special name: rhombus. It also belongs to the parallelogram family (and the quadrilateral family).", "Rhombus; parallelogram", "Rhombus and parallelogram", "Rhombus - also a parallelogram"],
    hints: ["", "", ""],
  },
];
