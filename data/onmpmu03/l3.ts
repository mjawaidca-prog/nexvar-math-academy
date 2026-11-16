// Lesson ONMPMU03 L3 - ON MPM2D B2.3: develop the equation for a circle
// with centre (0,0) and radius r, by applying the formula for the length
// of a line segment.
import type { PracticeItem } from "../u04";
import type { ONMPMU03LessonData } from "./index";

export const ONMPMU03L3_GOAL =
  "I can explain how the distance formula produces the equation x^2 + y^2 = r^2 for a circle centred at the origin, and test whether a point lies on the circle.";

export const ONMPMU03L3_VOCAB = [
  { term: "Circle", def: "the set of all points at one fixed distance, the radius, from a fixed point, the centre." },
  { term: "Radius", def: "the fixed distance from the centre to any point on the circle; also the segment joining them." },
  { term: "Equation of a circle", def: "for centre (0, 0) and radius r: x^2 + y^2 = r^2. A point is on the circle exactly when its coordinates satisfy this equation." },
];

export const ONMPMU03L3_TEACHING: ONMPMU03LessonData["teaching"] = {
  workedExample:
    "Take any point P(x, y) on a circle centred at the origin O(0, 0) with radius 5. The distance from O to P must equal 5. Apply the distance formula: sqrt((x - 0)^2 + (y - 0)^2) = 5, so sqrt(x^2 + y^2) = 5. Square both sides: x^2 + y^2 = 25. That IS the equation of the circle: x^2 + y^2 = r^2 with r = 5. Check a point: (3, 4) gives 9 + 16 = 25, so (3, 4) is on the circle - and indeed its distance from the origin is 5. The equation works because it is just the statement 'distance from the centre equals the radius' written in coordinates.",
  selfExplanation: {
    prompt: "Where does the 25 in x^2 + y^2 = 25 come from?",
    choices: [
      "It is the diameter of the circle, measured straight across through the centre from one side to the other",
      "It is the radius squared: the distance formula gives sqrt(x^2 + y^2) = 5, and squaring both sides gives 25",
      "It is the area of the circle",
    ],
    answer: "It is the radius squared: the distance formula gives sqrt(x^2 + y^2) = 5, and squaring both sides gives 25",
  },
  paired:
    "Write the equation of the circle centred at the origin with radius 10. -> x^2 + y^2 = 100: r^2 = 10^2 = 100.",
  faded:
    "A point (6, 8) lies on a circle centred at the origin. Its distance from the origin is sqrt(36 + 64) = ___, so the equation of the circle is x^2 + y^2 = ___. -> 10; 100",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 5" },
      caption: "A circle centred at the origin O with radius 5. Every point on the rim is exactly 5 units from O, which is what x^2 + y^2 = 25 says.",
    },
  },
};

export const ONMPMU03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the equation of the circle centred at the origin with radius 7. Give your answer in the form x^2 + y^2 = k.",
    answer: "x^2 + y^2 = 49", accept: ["x2 + y2 = 49", "x^2+y^2=49"],
    hints: [
      "The equation is x^2 + y^2 = r^2. Square the radius.",
      "r^2 = 7^2 = 49.",
      "x^2 + y^2 = 49.",
    ],
    wrongFeedback:
      "x^2 + y^2 = r^2 with r = 7 gives x^2 + y^2 = 49. The right side is the radius SQUARED, not the radius itself.",
  },
  {
    n: 2, type: "mc",
    question: "Which point lies on the circle x^2 + y^2 = 25?",
    choices: ["(5, 5)", "(3, 4)", "(1, 5)"],
    answer: "(3, 4)",
    hints: [
      "Substitute each point and see which one makes the equation true.",
      "(3, 4): 3^2 + 4^2 = 9 + 16. Compare with 25.",
      "Only (3, 4) gives exactly 25.",
    ],
    wrongFeedback:
      "(3, 4): 9 + 16 = 25, so it is on the circle. (5, 5) gives 50 (outside) and (1, 5) gives 26 (outside).",
  },
  {
    n: 3, type: "short",
    question: "A circle centred at the origin passes through (5, 12). Find its radius.",
    answer: "13", accept: ["13 units"],
    hints: [
      "The radius is the distance from (0, 0) to (5, 12).",
      "r = sqrt(5^2 + 12^2) = sqrt(25 + 144).",
      "r = sqrt(169) = 13.",
    ],
    wrongFeedback:
      "r = sqrt(25 + 144) = sqrt(169) = 13, the 5-12-13 triangle.",
  },
  {
    n: 4, type: "short",
    question: "A circle centred at the origin passes through (8, 15). Write its equation in the form x^2 + y^2 = k. What is k?",
    answer: "289", accept: ["x^2 + y^2 = 289"],
    hints: [
      "k is r^2, and r is the distance from the origin to (8, 15).",
      "r^2 = 8^2 + 15^2 = 64 + 225.",
      "k = 289 (and r = 17).",
    ],
    wrongFeedback:
      "r^2 = 8^2 + 15^2 = 289, so the equation is x^2 + y^2 = 289. (The radius itself is 17, but the equation needs r^2.)",
  },
  {
    n: 5, type: "mc",
    question: "The point (6, 8) is tested against the circle x^2 + y^2 = 100. The point is...",
    choices: ["Inside the circle", "On the circle", "Outside the circle"],
    answer: "On the circle",
    hints: [
      "Compute 6^2 + 8^2 and compare with 100.",
      "36 + 64 = 100 - exactly equal to r^2.",
      "Equal means the point is on the circle.",
    ],
    wrongFeedback:
      "6^2 + 8^2 = 100 = r^2, so the distance from the origin equals the radius: the point is ON the circle. Less than r^2 would be inside; more would be outside.",
  },
  {
    n: 6, type: "mc",
    question: "The point (2, 3) is tested against the circle x^2 + y^2 = 25. The point is...",
    choices: ["On the circle", "Outside the circle", "Inside the circle"],
    answer: "Inside the circle",
    hints: [
      "Compute 2^2 + 3^2 and compare with 25.",
      "4 + 9 = 13, which is less than 25.",
      "Its distance from the centre is less than the radius, so it is inside.",
    ],
    wrongFeedback:
      "2^2 + 3^2 = 13 < 25, so the point's distance from the origin is less than the radius 5: it lies inside the circle.",
  },
  {
    n: 7, type: "short",
    question: "A circular garden in Ottawa is modelled by a circle centred at the origin, and the point (9, 12) is on its edge. Find the radius of the garden, in the model's units.",
    answer: "15", accept: ["15 units"],
    hints: [
      "The radius is the distance from (0, 0) to (9, 12).",
      "r = sqrt(9^2 + 12^2) = sqrt(81 + 144).",
      "r = sqrt(225) = 15.",
    ],
    wrongFeedback:
      "r = sqrt(81 + 144) = sqrt(225) = 15, the 9-12-15 triangle.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Sofia claims the point (7, 24) lies on the circle x^2 + y^2 = 625. Is she correct?",
    choices: ["Yes, she is correct", "No - the point is inside the circle", "No - the point is outside the circle"],
    answer: "Yes, she is correct",
    hints: [
      "Substitute the point into x^2 + y^2 and compare with 625.",
      "7^2 + 24^2 = 49 + 576.",
      "49 + 576 = 625 exactly, so the point is on the circle.",
    ],
    wrongFeedback:
      "7^2 + 24^2 = 49 + 576 = 625 = r^2, so (7, 24) is exactly on the circle (its distance from the origin is 25). Sofia is correct.",
  },
  {
    n: 9, type: "short",
    question: "A circle centred at the origin has equation x^2 + y^2 = 169. The point (0, k) with k > 0 lies on the circle. Find k.",
    answer: "13", accept: ["k = 13"],
    hints: [
      "Substitute x = 0: the equation becomes k^2 = 169.",
      "Take the positive square root of 169.",
      "k = 13.",
    ],
    wrongFeedback:
      "With x = 0, y^2 = 169, so y = 13 (taking the positive value). The point is the top of the circle, one radius above the centre.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A circle centred at the origin passes through (20, 21). Write its equation in the form x^2 + y^2 = k. What is k?",
    answer: "841", accept: ["x^2 + y^2 = 841"],
    hints: [
      "k = r^2 = the sum of the squares of the coordinates of a point on the circle.",
      "k = 20^2 + 21^2 = 400 + 441.",
      "k = 841 (the radius is 29).",
    ],
    wrongFeedback:
      "k = 20^2 + 21^2 = 400 + 441 = 841, so the equation is x^2 + y^2 = 841. (The radius is sqrt(841) = 29.)",
  },
];
