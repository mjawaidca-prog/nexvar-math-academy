// Quiz A - first attempt form
// CCSS HSG-C.A.1, HSG-C.A.2, HSG-C.A.3, HSG-C.B.5, HSG-GPE.A.1
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A central angle measures 70 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure?",
    answer: "35 degrees", accept: ["35", "35 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "An angle is inscribed in a semicircle. What does it measure?",
    choices: ["45 degrees", "90 degrees", "180 degrees", "60 degrees"], answer: "90 degrees",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A line is tangent to a circle at point P. The radius to point P is drawn. What is the angle between the tangent line and the radius?",
    choices: ["45 degrees", "180 degrees", "90 degrees", "0 degrees"], answer: "90 degrees",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A quadrilateral is inscribed in a circle. One angle measures 120 degrees. What does the opposite angle measure?",
    answer: "60 degrees", accept: ["60", "60 deg"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The circumcenter of a triangle is...",
    choices: [
      "The point where the angle bisectors meet",
      "The point where the perpendicular bisectors of the sides meet",
      "The midpoint of the longest side",
      "The center of the inscribed circle",
    ], answer: "The point where the perpendicular bisectors of the sides meet",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the arc length for a central angle of 90 degrees in a circle of radius 10. Give the exact answer in terms of pi.",
    answer: "5pi", accept: ["5 pi"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is 270 degrees in radian measure?",
    choices: ["pi radians", "3pi/2 radians", "2pi radians", "pi/2 radians"], answer: "3pi/2 radians",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon says: \"The central angle on an arc is 56 degrees, so the inscribed angle on the same arc is 56 degrees too.\" Find Jon's mistake: what does the inscribed angle actually measure?",
    answer: "28 degrees", accept: ["28", "28 deg", "Jon used the full central angle. The inscribed angle is half the central angle on the same arc: 56 / 2 = 28 degrees."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circle has equation (x + 2)^2 + (y - 4)^2 = 49. State its center and radius.",
    answer: "Center (-2, 4), radius 7", accept: ["(-2, 4); 7", "center is (-2, 4) and radius is 7", "(-2, 4), 7"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the area of a sector with central angle 90 degrees in a circle of radius 8. Give the exact answer in terms of pi. (b) A quadrilateral is inscribed in a circle. One angle measures 95 degrees. What does the opposite angle measure?",
    answer: "(a) 16pi (b) 85 degrees", accept: ["16pi; 85", "(a) 16pi. (b) 85 degrees"],
    hints: ["", "", ""],
  },
];
