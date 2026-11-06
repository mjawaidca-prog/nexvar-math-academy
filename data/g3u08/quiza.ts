// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U08-polygons.md (outcome AB-G3-3G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many sides does an octagon have?",
    answer: "8", accept: ["8 sides"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You test an angle with the corner of a piece of paper and it fits exactly. What kind of angle is it?",
    answer: "A right angle", accept: ["Right angle", "right angle"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A quadrilateral has all sides 6 cm, and its angles are two wide and two sharp. Regular or irregular?",
    answer: "Irregular", accept: ["irregular"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A finished sort: Group 1 has a square and a rectangle. Group 2 has a triangle and a regular pentagon. Describe the sorting rule.",
    answer: "Has 4 sides", accept: ["Group 1 shapes have 4 sides", "Quadrilaterals vs not quadrilaterals", "Has four sides"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which pair is parallel?",
    choices: ["The top and bottom edges of a book cover", "The two blades of open scissors, where they cross", "Two sides of a triangle", "The hands of a clock at 3:00"], answer: "The top and bottom edges of a book cover",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which shape is irregular?",
    choices: ["A square", "An equilateral triangle with all sides equal and all angles equal", "A hexagon with all sides equal but one angle bigger than the others", "A regular pentagon"], answer: "A hexagon with all sides equal but one angle bigger than the others",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A flag is a rectangle with sides 9 cm, 5 cm, 9 cm, and 5 cm going around. How many pairs of parallel sides does the flag have?",
    answer: "2", accept: ["2 pairs"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sorting by the rule \"no parallel sides,\" Priya put a rectangle in the group because its next-door sides are not parallel. What is Priya's error?",
    choices: ["She checked only next-door sides — a rectangle's opposite sides are parallel, so it does not belong", "Priya is right — next-door sides decide the rule", "Rectangles have no parallel sides"], answer: "She checked only next-door sides — a rectangle's opposite sides are parallel, so it does not belong",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A triangle had exactly one right angle. It is flipped over. How many right angles does it have now?",
    answer: "1", accept: ["1 right angle"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A pentagon has all sides equal and all angles equal. It is then turned and slid to a new spot. Is it still a regular pentagon? Explain using both properties.",
    answer: "Yes - its sides are still all equal and its angles are still all equal", accept: ["Yes; turning and sliding do not change properties - both tests still pass", "Yes, both tests still pass: sides still equal, angles still equal"],
    hints: ["", "", ""],
  },
];
