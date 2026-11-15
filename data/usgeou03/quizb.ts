// Quiz B - parallel retake form
// CCSS HSG-C.A.1, HSG-C.A.2, HSG-C.A.3, HSG-C.B.5, HSG-GPE.A.1
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A central angle measures 130 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure?",
    answer: "65 degrees", accept: ["65", "65 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Points A and B are endpoints of a diameter. Point C is on the circle. What does angle ACB, with vertex at C, measure?",
    choices: ["45 degrees", "180 degrees", "60 degrees", "90 degrees"], answer: "90 degrees",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A tangent line touches a circle at point Q. Which statement about the radius to point Q is true?",
    choices: [
      "It is parallel to the tangent line",
      "It is perpendicular to the tangent line",
      "It has length zero",
      "It lies along the tangent line",
    ], answer: "It is perpendicular to the tangent line",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A quadrilateral is inscribed in a circle. One angle measures 88 degrees. What does the opposite angle measure?",
    answer: "92 degrees", accept: ["92", "92 deg"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The incenter of a triangle is...",
    choices: [
      "The point where the perpendicular bisectors of the sides meet",
      "The midpoint of the longest side",
      "The point where the angle bisectors meet",
      "The center of the circumscribed circle",
    ], answer: "The point where the angle bisectors meet",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the arc length for a central angle of 180 degrees in a circle of radius 5. Give the exact answer in terms of pi.",
    answer: "5pi", accept: ["5 pi"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is 90 degrees in radian measure?",
    choices: ["pi radians", "pi/2 radians", "2pi radians", "pi/4 radians"], answer: "pi/2 radians",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa says: \"The central angle on an arc is 84 degrees, so the inscribed angle on the same arc is 84 degrees too.\" Find Rosa's mistake: what does the inscribed angle actually measure?",
    answer: "42 degrees", accept: ["42", "42 deg", "Rosa used the full central angle. The inscribed angle is half the central angle on the same arc: 84 / 2 = 42 degrees."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circle has equation (x - 5)^2 + (y + 3)^2 = 81. State its center and radius.",
    answer: "Center (5, -3), radius 9", accept: ["(5, -3); 9", "center is (5, -3) and radius is 9", "(5, -3), 9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the area of a sector with central angle 180 degrees in a circle of radius 6. Give the exact answer in terms of pi. (b) A quadrilateral is inscribed in a circle. One angle measures 121 degrees. What does the opposite angle measure?",
    answer: "(a) 18pi (b) 59 degrees", accept: ["18pi; 59", "(a) 18pi. (b) 59 degrees"],
    hints: ["", "", ""],
  },
];
