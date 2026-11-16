// Lesson ONMPMU03 L2 - ON MPM2D B2.2: develop the formula for the length
// of a line segment, and use this formula to solve problems.
import type { PracticeItem } from "../u04";
import type { ONMPMU03LessonData } from "./index";

export const ONMPMU03L2_GOAL =
  "I can find the length of a line segment from its endpoints using the distance formula, which comes from the Pythagorean theorem.";

export const ONMPMU03L2_VOCAB = [
  { term: "Distance formula", def: "d = sqrt((x2 - x1)^2 + (y2 - y1)^2): the length of the segment joining (x1, y1) and (x2, y2)." },
  { term: "Horizontal change", def: "the difference in the x-coordinates of two points; one leg of the right triangle behind the distance formula." },
  { term: "Vertical change", def: "the difference in the y-coordinates of two points; the other leg of the right triangle behind the distance formula." },
];

export const ONMPMU03L2_TEACHING: ONMPMU03LessonData["teaching"] = {
  workedExample:
    "Find the length of the segment joining A(1, 2) and B(7, 10). Build a right triangle: the horizontal change is 7 - 1 = 6 and the vertical change is 10 - 2 = 8. The segment is the hypotenuse, so by the Pythagorean theorem d^2 = 6^2 + 8^2 = 36 + 64 = 100, and d = 10. In general, d = sqrt((x2 - x1)^2 + (y2 - y1)^2). The method works because every slanted segment is the hypotenuse of a right triangle whose legs are the coordinate differences.",
  selfExplanation: {
    prompt: "In the worked example, why are 6 and 8 squared and then added?",
    choices: [
      "Because areas are always added in geometry",
      "They are the legs of a right triangle, and the Pythagorean theorem says hypotenuse^2 = leg^2 + leg^2",
      "Because the distance formula says to square every number you see and then add all of the results together",
    ],
    answer: "They are the legs of a right triangle, and the Pythagorean theorem says hypotenuse^2 = leg^2 + leg^2",
  },
  paired:
    "Find the length of the segment joining C(0, 0) and D(3, 4). -> 5: horizontal change 3, vertical change 4, d = sqrt(9 + 16) = sqrt(25) = 5.",
  faded:
    "Find the length of the segment joining E(2, 1) and F(8, 9). The horizontal change is 6 and the vertical change is 8, so d = sqrt(36 + ___) = ___. -> 64; 10",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 12],
      points: [
        { at: [1, 2], label: "A (1, 2)" },
        { at: [7, 10], label: "B (7, 10)" },
      ],
      lines: [{ p1: [1, 2], p2: [7, 10] }],
      caption: "Segment AB from A(1, 2) to B(7, 10): 6 units across and 8 units up, so its length is the hypotenuse of a 6-8-10 right triangle.",
    },
  },
};

export const ONMPMU03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the length of the segment joining (0, 0) and (6, 8).",
    answer: "10", accept: ["10 units"],
    hints: [
      "The changes are 6 across and 8 up - a familiar right triangle.",
      "d = sqrt(6^2 + 8^2) = sqrt(36 + 64).",
      "d = sqrt(100) = 10.",
    ],
    wrongFeedback:
      "d = sqrt(6^2 + 8^2) = sqrt(100) = 10. This is the 6-8-10 triangle.",
  },
  {
    n: 2, type: "short",
    question: "Find the length of the segment joining (1, 1) and (6, 13).",
    answer: "13", accept: ["13 units"],
    hints: [
      "Horizontal change: 6 - 1 = 5. Vertical change: 13 - 1 = 12.",
      "d = sqrt(5^2 + 12^2) = sqrt(25 + 144).",
      "d = sqrt(169) = 13.",
    ],
    wrongFeedback:
      "Changes are 5 and 12: d = sqrt(25 + 144) = sqrt(169) = 13, the 5-12-13 triangle.",
  },
  {
    n: 3, type: "mc",
    question: "What is the length of the segment joining (-2, 3) and (4, 3)?",
    choices: ["2", "6", "0"],
    answer: "6",
    hints: [
      "Both points have the same y-coordinate, so the segment is horizontal.",
      "For a horizontal segment, the length is just the difference in x: 4 - (-2).",
      "The length is 6.",
    ],
    wrongFeedback:
      "The y-coordinates are equal, so the segment is horizontal with length 4 - (-2) = 6. The distance formula gives the same result: sqrt(6^2 + 0^2) = 6.",
  },
  {
    n: 4, type: "short",
    question: "Find the length of the segment joining (2, -1) and (10, 14).",
    answer: "17", accept: ["17 units"],
    hints: [
      "Horizontal change: 10 - 2 = 8. Vertical change: 14 - (-1) = 15.",
      "d = sqrt(8^2 + 15^2) = sqrt(64 + 225).",
      "d = sqrt(289) = 17.",
    ],
    wrongFeedback:
      "Changes are 8 and 15: d = sqrt(64 + 225) = sqrt(289) = 17, the 8-15-17 triangle. Note 14 - (-1) = 15, not 13.",
  },
  {
    n: 5, type: "short",
    question: "Triangle ABC has vertices A(0, 0), B(9, 0) and C(9, 12). Find the length of the hypotenuse AC.",
    answer: "15", accept: ["15 units"],
    hints: [
      "AC joins (0, 0) to (9, 12): changes of 9 and 12.",
      "d = sqrt(9^2 + 12^2) = sqrt(81 + 144).",
      "d = sqrt(225) = 15.",
    ],
    wrongFeedback:
      "d = sqrt(9^2 + 12^2) = sqrt(225) = 15, the 9-12-15 triangle (3-4-5 scaled by 3).",
  },
  {
    n: 6, type: "short",
    question: "A side path on a grid map runs from (3, 4) to (3, 16). Find the length of this path segment.",
    answer: "12", accept: ["12 units"],
    hints: [
      "The side path joins points with the same x-coordinate, so it is vertical.",
      "Its length is the difference in y: 16 - 4.",
      "The length is 12.",
    ],
    wrongFeedback:
      "Same x-coordinate means a vertical segment: length = 16 - 4 = 12. The distance formula agrees: sqrt(0^2 + 12^2) = 12.",
  },
  {
    n: 7, type: "short",
    question: "Two towns on a coordinate map of Ontario are at (2, 3) and (9, 27), with grid units in kilometres. Find the straight-line distance between the towns, in kilometres.",
    answer: "25 km", accept: ["25", "25 kilometres"],
    hints: [
      "Horizontal change: 9 - 2 = 7. Vertical change: 27 - 3 = 24.",
      "d = sqrt(7^2 + 24^2) = sqrt(49 + 576).",
      "d = sqrt(625) = 25 km.",
    ],
    wrongFeedback:
      "Changes are 7 and 24: d = sqrt(49 + 576) = sqrt(625) = 25 km, the 7-24-25 triangle.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the length of the segment joining (-3, -4) and (3, 4).",
    answer: "10", accept: ["10 units"],
    hints: [
      "Subtract carefully: 3 - (-3) and 4 - (-4).",
      "Changes are 6 and 8. d = sqrt(6^2 + 8^2).",
      "d = sqrt(100) = 10.",
    ],
    wrongFeedback:
      "Horizontal change 3 - (-3) = 6; vertical change 4 - (-4) = 8. d = sqrt(36 + 64) = sqrt(100) = 10.",
  },
  {
    n: 9, type: "short",
    question: "Triangle DEF has vertices D(1, 2), E(5, 2) and F(5, 5). Find the perimeter of the triangle.",
    answer: "12", accept: ["12 units"],
    hints: [
      "Find all three side lengths first. DE is horizontal and EF is vertical.",
      "DE = 4, EF = 3, and DF = sqrt(4^2 + 3^2) = 5.",
      "Perimeter = 4 + 3 + 5 = 12.",
    ],
    wrongFeedback:
      "DE = 5 - 1 = 4; EF = 5 - 2 = 3; DF = sqrt(16 + 9) = 5. Perimeter = 4 + 3 + 5 = 12.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Marco claims the segment joining (0, 5) and (12, 0) has length 13. Is he correct?",
    choices: ["Yes, he is correct", "No - the length is 17", "No - the length is 7"],
    answer: "Yes, he is correct",
    hints: [
      "Check his claim with the distance formula before you judge it.",
      "Changes are 12 and -5; squares remove the sign: sqrt(144 + 25).",
      "sqrt(169) = 13, so the claim holds.",
    ],
    wrongFeedback:
      "d = sqrt(12^2 + 5^2) = sqrt(144 + 25) = sqrt(169) = 13, the 5-12-13 triangle. Marco is correct.",
  },
];
