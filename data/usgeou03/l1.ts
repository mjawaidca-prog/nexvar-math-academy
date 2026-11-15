// Lesson USGEOU03 L1 - CCSS HSG-C.A.1, HSG-C.A.2 (all circles similar; central, inscribed and circumscribed angles)
import type { PracticeItem } from "../u04";
import type { USGEOU03LessonData } from "./index";

export const USGEOU03L1_GOAL =
  "I can explain why all circles are similar, and I can use the relationships among central angles, inscribed angles and circumscribed angles: an inscribed angle is half the central angle on the same arc, an angle inscribed in a semicircle is a right angle, and a tangent line is perpendicular to the radius at the point of tangency.";

export const USGEOU03L1_VOCAB = [
  { term: "Central angle", def: "an angle whose vertex is the center of a circle and whose sides pass through two points on the circle." },
  { term: "Inscribed angle", def: "an angle whose vertex is on the circle and whose sides pass through two other points on the circle." },
  { term: "Intercepted arc", def: "the part of the circle that lies between the two points where an angle's sides meet the circle; a central angle and an inscribed angle that meet the circle at the same two points intercept the same arc." },
  { term: "Tangent line", def: "a line that touches a circle at exactly one point, called the point of tangency." },
];

export const USGEOU03L1_TEACHING: USGEOU03LessonData["teaching"] = {
  workedExample:
    "Why all circles are similar: take any two circles. A translation can carry the center of the first circle onto the center of the second, and then a dilation centered at that point, with scale factor equal to the ratio of the radii, carries the first circle exactly onto the second. Because a sequence of a rigid motion and a dilation carries any circle onto any other, all circles are similar. Now the angle relationships. A central angle and an inscribed angle intercept the SAME arc in this example: the central angle measures 80 degrees. Step 1 (the inscribed angle theorem): an inscribed angle intercepting the same arc is HALF the central angle. Step 2 (compute): 80 / 2 = 40, so the inscribed angle measures 40 degrees. Step 3 (the semicircle case): if the intercepted arc is a semicircle, the central angle is 180 degrees, so the inscribed angle is 180 / 2 = 90 degrees - an angle inscribed in a semicircle is always a right angle. Step 4 (the tangent case): a tangent line touches the circle at one point, and the radius drawn to that point of tangency is perpendicular to the tangent line, so the angle between the radius and the tangent line is 90 degrees.",
  selfExplanation: {
    prompt: "An inscribed angle is half the central angle on the same arc because...",
    choices: [
      "It intercepts the same arc, so it is half as large",
      "It is always 90 degrees",
      "The central angle is measured at the center of the circle and the inscribed angle is measured at a point on the edge of the circle far away from the center",
    ],
    answer: "It intercepts the same arc, so it is half as large",
  },
  paired:
    "A central angle measures 120 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure? -> Half of 120 degrees: 120 / 2 = 60 degrees.",
  faded:
    "\"A central angle measures 70 degrees. An inscribed angle on the same arc measures 70 / 2 = ___ degrees\" -> 35 degrees",
};

export const USGEOU03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A central angle measures 100 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure?",
    answer: "50 degrees", accept: ["50", "50 deg"],
    hints: [
      "An inscribed angle is half the central angle that intercepts the same arc.",
      "Take half of the central angle given here: 100 degrees.",
      "Compute: 100 / 2.",
    ],
    wrongFeedback:
      "The inscribed angle is half the central angle on the same arc: 100 / 2 = 50 degrees. Answering 100 degrees copies the central angle - the inscribed angle is never equal to it (unless both are 0).",
  },
  {
    n: 2, type: "mc",
    question: "An angle is inscribed in a semicircle: its vertex is on the circle and its sides pass through the two endpoints of a diameter. What does the angle measure?",
    choices: ["45 degrees", "90 degrees", "180 degrees", "60 degrees"], answer: "90 degrees",
    hints: [
      "A semicircle is intercepted by a central angle of 180 degrees.",
      "The inscribed angle is half of that central angle.",
      "Compute: 180 / 2.",
    ],
    wrongFeedback:
      "The central angle for a semicircle is 180 degrees, and the inscribed angle is half of it: 180 / 2 = 90 degrees. An angle inscribed in a semicircle is always a right angle.",
  },
  {
    n: 3, type: "short",
    question: "An inscribed angle measures 35 degrees. A central angle intercepts the same arc. What does the central angle measure?",
    answer: "70 degrees", accept: ["70", "70 deg"],
    hints: [
      "The central angle is double the inscribed angle on the same arc.",
      "Work in reverse here: multiply the inscribed angle by 2.",
      "Compute: 35 x 2.",
    ],
    wrongFeedback:
      "The central angle is twice the inscribed angle on the same arc: 35 x 2 = 70 degrees. Halving 35 would go the wrong way - the central angle is the larger of the two.",
  },
  {
    n: 4, type: "mc",
    question: "Why are all circles similar?",
    choices: [
      "All circles have the same radius",
      "Any circle can be carried to any other by a translation and a dilation",
      "All circles have the same center",
      "Circles have no angles, so they cannot differ",
    ], answer: "Any circle can be carried to any other by a translation and a dilation",
    hints: [
      "Similarity means one figure can be carried onto the other by rigid motions and dilations.",
      "A translation matches up the centers; then one more move matches up the sizes.",
      "Pick the choice that names a translation plus the size-changing move.",
    ],
    wrongFeedback:
      "Translate one center onto the other, then dilate by the ratio of the radii: that carries any circle onto any other, so all circles are similar. Circles do not share one radius or one center - the dilation is exactly what handles the different sizes.",
  },
  {
    n: 5, type: "short",
    question: "An inscribed angle measures 48 degrees. A central angle intercepts the same arc. What does the central angle measure?",
    answer: "96 degrees", accept: ["96", "96 deg"],
    hints: [
      "The central angle is double the inscribed angle on the same arc.",
      "Multiply the inscribed angle here, 48 degrees, by 2.",
      "Compute: 48 x 2.",
    ],
    wrongFeedback:
      "Central angle = 2 x inscribed angle on the same arc: 48 x 2 = 96 degrees. The answer 24 degrees halves when it should double.",
  },
  {
    n: 6, type: "short",
    question: "Points A and B are the endpoints of a diameter of a circle. Point C is another point on the circle, and angle ACB has its vertex at C. What does angle ACB measure?",
    answer: "90 degrees", accept: ["90", "90 deg"],
    hints: [
      "Angle ACB is inscribed in a semicircle, because AB is a diameter.",
      "The central angle on a semicircle is 180 degrees; take half.",
      "Compute: 180 / 2.",
    ],
    wrongFeedback:
      "Because AB is a diameter, angle ACB is inscribed in a semicircle, so it is half of 180 degrees: 90 degrees. Any angle inscribed in a semicircle is a right angle, wherever C sits on the circle.",
  },
  {
    n: 7, type: "mc",
    question: "A central angle measures 64 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure?",
    choices: ["128 degrees", "64 degrees", "32 degrees", "16 degrees"], answer: "32 degrees",
    hints: [
      "The inscribed angle is half the central angle on the same arc.",
      "Take half of 64 degrees.",
      "Compute: 64 / 2.",
    ],
    wrongFeedback:
      "Half of 64 degrees is 32 degrees. The choice 128 degrees doubles instead of halving, and 64 degrees just copies the central angle.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"The central angle on an arc is 90 degrees, so the inscribed angle on the same arc is also 90 degrees.\" Find Maya's mistake: what does the inscribed angle actually measure?",
    answer: "45 degrees", accept: ["45", "45 deg", "Maya used the full central angle. The inscribed angle is half the central angle on the same arc: 90 / 2 = 45 degrees."],
    hints: [
      "Maya kept the central angle's measure. What should happen to it?",
      "An inscribed angle is HALF the central angle intercepting the same arc.",
      "Compute: 90 / 2.",
    ],
    wrongFeedback:
      "Maya's mistake is using the full central angle as the inscribed angle. The inscribed angle is half the central angle on the same arc: 90 / 2 = 45 degrees.",
  },
  {
    n: 9, type: "short",
    question: "A line is tangent to a circle at point T, and the radius to point T is drawn. What is the measure of the angle between the tangent line and that radius?",
    answer: "90 degrees", accept: ["90", "90 deg"],
    hints: [
      "A tangent line meets the radius at the point of tangency in a special way.",
      "The radius to the point of tangency is perpendicular to the tangent line.",
      "Perpendicular lines meet at a right angle.",
    ],
    wrongFeedback:
      "A tangent line is perpendicular to the radius drawn to the point of tangency, so the angle between them is 90 degrees. Tangency is not just touching - it forces this right angle.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A central angle measures 86 degrees. An inscribed angle intercepts the same arc. What does the inscribed angle measure? (b) An angle is inscribed in a semicircle. What does it measure?",
    answer: "(a) 43 degrees (b) 90 degrees", accept: ["43; 90", "43 degrees and 90 degrees", "(a) 43 degrees. (b) 90 degrees - half of 86, and half of 180."],
    hints: [
      "Both parts use the same rule: the inscribed angle is half the central angle on the same arc.",
      "(a) Half of 86. (b) A semicircle has central angle 180 degrees; take half.",
      "Compute: (a) 86 / 2; (b) 180 / 2.",
    ],
    wrongFeedback:
      "Part (a): 86 / 2 = 43 degrees. Part (b): a semicircle's central angle is 180 degrees, so the inscribed angle is 180 / 2 = 90 degrees. Both parts are the one halving rule.",
  },
];
