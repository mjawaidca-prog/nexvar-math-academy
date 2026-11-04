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
    question: "Sort by the rule \"all sides equal\": a square, a rectangle with sides 6 cm, 4 cm, 6 cm, 4 cm, an equilateral triangle, and a house-shaped pentagon with sides 5 cm, 5 cm, 3 cm, 3 cm, 4 cm. Which shapes are in the group?",
    answer: "The square and the equilateral triangle", accept: ["Square and equilateral triangle"],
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
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "After turning (rotating) a square, Dev says: \"It is a diamond now, not a square, so its sides are not equal anymore.\" Find Dev's error.",
    answer: "Turning a shape does not change its properties - the rotated square still has all sides equal and is still a square", accept: ["Dev's error: turning a shape does not change its properties. The rotated square still has all sides equal (and all angles right angles) - it is a square in a new direction, not a new shape."],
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
    answer: "It still has 4 right angles and its opposite sides are still equal", accept: ["Any two of: opposite sides still equal (5 with 5, 7 with 7); 4 right angles still; opposite sides still parallel."],
    hints: ["", "", ""],
  },
];
