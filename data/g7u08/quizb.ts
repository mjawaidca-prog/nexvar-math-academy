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
    question: "Point S lies on the perpendicular bisector of segment MN. The distance from S to M is 7 cm. The distance from S to N is:",
    choices: ["7 cm", "3.5 cm", "14 cm", "It cannot be known"],
    answer: "7 cm",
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
      "Kay is constructing the perpendicular bisector of segment MN. She opens the compass wider than half of MN and draws arcs from M, but then closes the compass to a narrower opening before drawing the arcs from N. The crossings above and below MN are lopsided and her line does not cross MN at its midpoint. Find Kay's mistake and state the fix.",
    answer: "Kay changed the compass opening between endpoints - the arcs from M and from N must use the SAME opening (more than half of MN), so the crossings sit centred over the midpoint",
    accept: ["She changed the opening; both endpoints must use the same opening, more than half of MN", "Use the same opening for both endpoints"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - transformation coordinates",
    question:
      "A triangle has vertices (2, 4), (6, 4), (2, 7). Rotate it 180° about the origin. List the three image vertices in the same order.",
    answer: "(-2, -4); (-6, -4); (-2, -7)",
    accept: ["(-2, -4), (-6, -4), (-2, -7)", "(-2,-4); (-6,-4); (-2,-7)", "(-2,-4), (-6,-4), (-2,-7)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Two points move under one transformation: (-2, 5) -> (2, 5) and (3, -1) -> (-3, -1). Describe the transformation fully.",
    answer: "A reflection over the y-axis",
    accept: ["Reflection over the y-axis", "Reflection in the y-axis"],
    hints: ["", "", ""],
  },
];
