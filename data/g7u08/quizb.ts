// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U08-QUIZ-A-and-B.md (outcomes AB-G7-SS3 + SS4 + SS5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "An angle bisector splits an angle into:",
    choices: ["Two unequal angles", "Two equal angles", "A right angle, always", "Three equal parts"],
    answer: "Two equal angles",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The perpendicular bisector of a segment 18 cm long crosses the segment how far from one endpoint?",
    answer: "9 cm", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "In which quadrant is the point (7, -3)?",
    answer: "Quadrant IV", accept: ["IV", "Quadrant 4"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Translate the point (5, -2) by (x - 6, y + 1). Write the image.",
    answer: "(-1, -1)", accept: ["(-1,-1)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc", gate: true, gateLabel: "Gate - construction knowledge",
    question: "The FIRST step in constructing an angle bisector is:",
    choices: [
      "Draw arcs from two points on the sides of the angle",
      "Draw an arc centred at the vertex that crosses both sides of the angle",
      "Measure the angle with a protractor",
      "Draw any ray from the vertex through the angle",
    ],
    answer: "Draw an arc centred at the vertex that crosses both sides of the angle",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question:
      "A triangle has vertices (3, -1), (6, -1), (3, -4). Reflect it over the x-axis. List the three image vertices in the same order.",
    answer: "(3, 1); (6, 1); (3, 4)",
    accept: ["(3, 1), (6, 1), (3, 4)", "(3,1); (6,1); (3,4)", "(3,1), (6,1), (3,4)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Rotate the point (-4, 2) by 90° counterclockwise about the origin. Write the image.",
    answer: "(-2, -4)", accept: ["(-2,-4)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question:
      "Kay is constructing the perpendicular bisector of segment MN. She sets the compass to exactly half the length of MN; the arcs from M and from N touch at only one point, on the segment itself, and she cannot draw the bisector. Find Kay's mistake and state the fix.",
    answer:
      "Kay's opening was too small: exactly half makes the arcs touch at the midpoint instead of crossing. Fix: open the compass to MORE than half of MN (same opening from both endpoints) so the arcs cross above and below, then join the crossings.",
    accept: ["Open the compass to more than half of MN", "Her opening was exactly half; it must be more than half"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - transformation coordinates",
    question:
      "A rectangle has vertices (-1, 1), (2, 1), (2, 3), (-1, 3). Reflect it over the x-axis. List the four image vertices in the same order.",
    answer: "(-1, -1); (2, -1); (2, -3); (-1, -3)",
    accept: ["(-1, -1), (2, -1), (2, -3), (-1, -3)", "(-1,-1); (2,-1); (2,-3); (-1,-3)", "(-1,-1), (2,-1), (2,-3), (-1,-3)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A point moves from (-2, 5) to (2, 5). Describe the transformation fully.",
    answer: "A reflection over the y-axis",
    accept: ["Reflection over the y-axis", "Reflection in the y-axis"],
    hints: ["", "", ""],
  },
];
