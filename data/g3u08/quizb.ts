// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U08-polygons.md (outcome AB-G3-3G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many vertices does a pentagon have?",
    answer: "5", accept: ["5 vertices"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An angle opens a little wider than the corner of a book. Is it a right angle?",
    answer: "No", accept: ["No - it is greater than a right angle", "no"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A triangle has sides 6 cm, 6 cm, 6 cm and all angles equal. Regular or irregular?",
    answer: "Regular", accept: ["regular"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A finished sort: Group 1 has an equilateral triangle, a square, and a regular pentagon. Group 2 has a rectangle and a triangle with all sides different. Describe the sorting rule.",
    answer: "Group 1 shapes are regular polygons", accept: ["Regular polygons", "Is a regular polygon", "All sides equal and all angles equal"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which pair is perpendicular?",
    choices: ["The two rails of a train track", "The two edges of a piece of paper that meet at one corner", "The top and bottom edges of a shelf", "Opposite sides of a door"], answer: "The two edges of a piece of paper that meet at one corner",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which shape is regular?",
    choices: ["A rectangle with all angles right but sides 7 cm, 3 cm, 7 cm, 3 cm", "A quadrilateral with all sides 5 cm but angles that are not all equal", "A hexagon with all sides equal and all angles equal", "A pentagon with all angles equal but sides that are not all equal"], answer: "A hexagon with all sides equal and all angles equal",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A rectangular rug has a book corner fitting exactly into every corner. How many right angles does the rug have?",
    answer: "4", accept: ["4 right angles"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "After turning (rotating) a square, Dev says: \"It is a diamond now, not a square, so its sides are not equal anymore.\" What is Dev's error?",
    choices: ["Turning changes no properties — the sides are still all equal and it is still a square", "Dev is right — a diamond is not a square", "Turning makes two sides longer"], answer: "Turning changes no properties — the sides are still all equal and it is still a square",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A regular hexagon is slid across the page. Before the slide it had 6 equal sides. How many equal sides does it have now?",
    answer: "6", accept: ["6 equal sides"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has sides 5 cm, 7 cm, 5 cm, 7 cm and 4 right angles. It is flipped over. Describe two properties it still has after the flip.",
    answer: "It still has 4 right angles and its opposite sides are still equal", accept: ["It still has 4 right angles and its opposite sides are still parallel", "Its opposite sides are still equal and still parallel", "4 right angles and opposite sides still equal", "Opposite sides still equal (5 with 5, 7 with 7) and 4 right angles still"],
    hints: ["", "", ""],
  },
];
