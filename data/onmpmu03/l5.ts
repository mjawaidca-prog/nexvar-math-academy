// Lesson ONMPMU03 L5 - ON MPM2D B3.3: plan and implement a multi-step
// strategy that uses analytic geometry and algebraic techniques to verify
// a geometric property.
import type { PracticeItem } from "../u04";
import type { ONMPMU03LessonData } from "./index";

export const ONMPMU03L5_GOAL =
  "I can plan and carry out a multi-step analytic-geometry strategy - using midpoints, lengths and slopes - to verify a geometric property.";

export const ONMPMU03L5_VOCAB = [
  { term: "Slope", def: "m = (y2 - y1) / (x2 - x1): the steepness of a line. Equal slopes mean parallel lines; slopes whose product is -1 mean perpendicular lines." },
  { term: "Verify", def: "to prove a claim for specific given figures by computing the relevant quantities and comparing them." },
  { term: "Bisect", def: "to cut into two equal parts. Two segments bisect each other when they share the same midpoint." },
  { term: "Midpoint theorem", def: "the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length." },
];

export const ONMPMU03L5_TEACHING: ONMPMU03LessonData["teaching"] = {
  workedExample:
    "Verify the midpoint theorem for triangle A(0, 0), B(8, 0), C(4, 6): the segment joining the midpoints of AB and AC should be parallel to BC and half its length. Step 1 - midpoints: midpoint of AB is (4, 0); midpoint of AC is (2, 3). Step 2 - slopes: slope of the joining segment = (3 - 0) / (2 - 4) = -3/2; slope of BC = (6 - 0) / (4 - 8) = -3/2. Equal slopes, so the segments are parallel. Step 3 - lengths: joining segment = sqrt(2^2 + 3^2) = sqrt(13), about 3.6; BC = sqrt(4^2 + 6^2) = sqrt(52), about 7.2, and sqrt(52) = 2 x sqrt(13). Half the length, as claimed. The strategy works because each part of the claim (parallel, half length) is turned into a computation that can be checked exactly.",
  selfExplanation: {
    prompt: "In the worked example, why were BOTH slopes and lengths computed?",
    choices: [
      "Because every verification needs at least four computations",
      "Because lengths alone would also prove the segments parallel, so the slopes were computed only as an extra safety check",
      "Because the claim has two parts - parallel and half length - and each part needs its own check: slopes for parallel, lengths for half",
    ],
    answer: "Because the claim has two parts - parallel and half length - and each part needs its own check: slopes for parallel, lengths for half",
  },
  paired:
    "Verify that the diagonals of rectangle A(0, 0), B(6, 0), C(6, 4), D(0, 4) bisect each other. -> Midpoint of AC = (3, 2); midpoint of BD = (3, 2). The midpoints are the same point, so the diagonals bisect each other.",
  faded:
    "Quadrilateral A(2, 3), B(8, 4), C(10, 9), D(4, 8). The midpoint of diagonal AC is (6, ___) and the midpoint of diagonal BD is (6, ___), so the diagonals ___ each other. -> 6; 6; bisect",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 8],
      points: [
        { at: [0, 0], label: "A (0, 0)" },
        { at: [8, 0], label: "B (8, 0)" },
        { at: [4, 6], label: "C (4, 6)" },
        { at: [4, 0], label: "(4, 0)", tone: "result" },
        { at: [2, 3], label: "(2, 3)", tone: "result" },
      ],
      polygons: [{ points: [[0, 0], [8, 0], [4, 6]], vertexLabels: ["A", "B", "C"] }],
      lines: [{ p1: [4, 0], p2: [2, 3], tone: "b" }],
      caption: "Triangle ABC with the segment joining the midpoints (4, 0) and (2, 3) of sides AB and AC. That segment is parallel to BC and half its length.",
    },
  },
};

export const ONMPMU03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Quadrilateral ABCD has vertices A(1, 2), B(7, 3), C(9, 8), D(3, 7). To check whether its diagonals bisect each other, find the midpoint of diagonal AC. Give your answer as (x, y).",
    answer: "(5, 5)", accept: ["5, 5", "(5,5)"],
    hints: [
      "Average the coordinates of A(1, 2) and C(9, 8).",
      "x: (1 + 9) / 2 = 5. y: (2 + 8) / 2.",
      "The midpoint of AC is (5, 5).",
    ],
    wrongFeedback:
      "Midpoint of AC: ((1 + 9) / 2, (2 + 8) / 2) = (5, 5). (The midpoint of BD is also (5, 5), so the diagonals do bisect each other and ABCD is a parallelogram.)",
  },
  {
    n: 2, type: "mc",
    question: "Triangle with vertices A(0, 0), B(4, 2), C(-1, 2). Slope of AB is 1/2 and slope of AC is -2. What does this prove about angle A?",
    choices: [
      "Angle A is a right angle, because (1/2) x (-2) = -1, so AB and AC are perpendicular",
      "Angle A is 45 degrees, because the slopes are fractions",
      "Nothing - slopes cannot tell you about angles",
    ],
    answer: "Angle A is a right angle, because (1/2) x (-2) = -1, so AB and AC are perpendicular",
    hints: [
      "Perpendicular lines have slopes whose product is -1.",
      "Multiply the two slopes: (1/2) x (-2).",
      "The product is -1, so the sides meeting at A are perpendicular.",
    ],
    wrongFeedback:
      "Slopes with product -1 belong to perpendicular lines. (1/2) x (-2) = -1, so AB is perpendicular to AC and angle A is a right angle.",
  },
  {
    n: 3, type: "short",
    question: "For the triangle A(0, 0), B(4, 2), C(-1, 2): AB^2 = 20 and AC^2 = 5. Using the Pythagorean theorem to confirm the right angle at A, what should BC^2 equal?",
    answer: "25", accept: ["BC^2 = 25"],
    hints: [
      "If angle A is right, BC is the hypotenuse: BC^2 = AB^2 + AC^2.",
      "Add 20 and 5.",
      "BC^2 = 25 (so BC = 5).",
    ],
    wrongFeedback:
      "BC^2 = AB^2 + AC^2 = 20 + 5 = 25, and indeed the distance formula gives BC = 5. The two checks agree: the triangle is right-angled at A.",
  },
  {
    n: 4, type: "short",
    question: "Rectangle ABCD has vertices A(1, 1), B(7, 1), C(7, 5), D(1, 5). Find the midpoint of diagonal AC. Give your answer as (x, y).",
    answer: "(4, 3)", accept: ["4, 3", "(4,3)"],
    hints: [
      "Average the coordinates of A(1, 1) and C(7, 5).",
      "x: (1 + 7) / 2 = 4. y: (1 + 5) / 2.",
      "The midpoint of AC is (4, 3).",
    ],
    wrongFeedback:
      "Midpoint of AC: ((1 + 7) / 2, (1 + 5) / 2) = (4, 3). Diagonal BD has the same midpoint, confirming the diagonals bisect each other.",
  },
  {
    n: 5, type: "short",
    question: "Triangle A(2, 1), B(10, 1), C(6, 7). By the midpoint theorem, the segment joining the midpoints of AB and AC is half the length of BC. Find the length of BC, to the nearest tenth.",
    answer: "7.2", accept: ["7.2 units", "about 7.2"],
    hints: [
      "BC joins (10, 1) and (6, 7): changes of -4 and 6.",
      "BC = sqrt(16 + 36) = sqrt(52).",
      "sqrt(52) is about 7.2.",
    ],
    wrongFeedback:
      "BC = sqrt((10 - 6)^2 + (7 - 1)^2) = sqrt(16 + 36) = sqrt(52), about 7.2. The joining segment is sqrt(13), about 3.6 - exactly half, as the theorem requires.",
  },
  {
    n: 6, type: "mc",
    question: "Points A(2, 2), B(8, 2), C(5, 7). Distances: AB = 6, AC = sqrt(34), BC = sqrt(34). Which verdict is correct?",
    choices: [
      "The triangle is scalene, because all sides differ",
      "The triangle is isosceles, because AC = BC",
      "The triangle is equilateral, because all sides are equal",
    ],
    answer: "The triangle is isosceles, because AC = BC",
    hints: [
      "Compare the three lengths: two of them match exactly.",
      "AC and BC are both sqrt(34), while AB is 6.",
      "Two equal sides means isosceles.",
    ],
    wrongFeedback:
      "AC = BC = sqrt(34), so the triangle has two equal sides: it is isosceles. It is not equilateral (AB = 6 differs) and not scalene (two sides are equal).",
  },
  {
    n: 7, type: "mc",
    question: "Quadrilateral A(1, 2), B(7, 3), C(9, 8), D(3, 7) has side lengths AB = sqrt(37), BC = sqrt(29), CD = sqrt(37), DA = sqrt(29). What do these lengths verify?",
    choices: [
      "It is a square, because all sides are equal",
      "It is a parallelogram, because both pairs of opposite sides are equal",
      "Nothing - equal opposite sides happen in every quadrilateral",
    ],
    answer: "It is a parallelogram, because both pairs of opposite sides are equal",
    hints: [
      "Match up the opposite pairs: AB with CD, BC with DA.",
      "AB = CD and BC = DA: both opposite pairs are equal.",
      "Equal opposite sides is the signature of a parallelogram.",
    ],
    wrongFeedback:
      "AB = CD = sqrt(37) and BC = DA = sqrt(29): both pairs of opposite sides are equal, which verifies that the quadrilateral is a parallelogram. A square would need all four sides equal.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "Quadrilateral A(0, 1), B(5, 0), C(8, 5), D(3, 6). The midpoint of diagonal AC is (4, 3) and the midpoint of diagonal BD is (4, 3). (a) Do the diagonals bisect each other? Answer yes or no. (b) What kind of quadrilateral must ABCD be?",
    answer: "(a) Yes (b) A parallelogram",
    accept: ["yes; a parallelogram", "Yes - a parallelogram", "(a) Yes (b) Parallelogram"],
    hints: [
      "Bisecting each other means sharing the same midpoint - compare the two given midpoints.",
      "The midpoints are identical, and a quadrilateral whose diagonals bisect each other is a parallelogram.",
      "(a) Yes. (b) A parallelogram.",
    ],
    wrongFeedback:
      "The diagonals share the midpoint (4, 3), so each one cuts the other into two equal parts: yes, they bisect each other, and that property makes ABCD a parallelogram.",
  },
  {
    n: 9, type: "short",
    question: "Points P(0, 0), Q(6, 8), R(6, 0). Find the length of the longest side of triangle PQR.",
    answer: "10", accept: ["10 units"],
    hints: [
      "Compute all three lengths: PR is horizontal, QR is vertical, PQ is slanted.",
      "PR = 6, QR = 8, PQ = sqrt(6^2 + 8^2).",
      "PQ = sqrt(100) = 10, the longest side.",
    ],
    wrongFeedback:
      "PR = 6 and QR = 8, and PQ = sqrt(36 + 64) = sqrt(100) = 10. PQ is the longest side - and since 6^2 + 8^2 = 10^2, the triangle is right-angled at R.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Find the slope of the line through A(0, 0) and B(4, 2). Give it as a fraction. (b) The slope of AC, for C(-1, 2), is -2. Are AB and AC perpendicular? Answer yes or no.",
    answer: "(a) 1/2 (b) Yes",
    accept: ["1/2; yes", "(a) 1/2 (b) yes", "0.5; Yes"],
    hints: [
      "(a) Slope = (2 - 0) / (4 - 0). (b) Multiply the two slopes.",
      "(a) 2/4 simplifies to 1/2. (b) (1/2) x (-2) = -1.",
      "(a) 1/2. (b) Yes - a product of -1 means perpendicular.",
    ],
    wrongFeedback:
      "(a) Slope of AB = (2 - 0) / (4 - 0) = 1/2. (b) (1/2) x (-2) = -1, the perpendicular test, so yes, AB and AC are perpendicular.",
  },
];
