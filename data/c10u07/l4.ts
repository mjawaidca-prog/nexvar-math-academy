// Lesson C10U07 L4 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L4_GOAL =
  "I can decide whether two lines are parallel, perpendicular, or neither by comparing their slopes, and find slopes and points for lines parallel or perpendicular to a given line.";

export const C10U07L4_VOCAB = [
  { term: "Parallel lines", def: "lines in a plane that never meet; for non-vertical lines, they have EQUAL slopes." },
  { term: "Perpendicular lines", def: "lines that meet at a right angle; their slopes are negative reciprocals (product -1)." },
  { term: "Negative reciprocal", def: "flip the fraction and change the sign: the negative reciprocal of 2/3 is -3/2; of -4 is 1/4. (Vertical and horizontal lines are the special perpendicular pair: undefined slope with slope 0.)" },
];

export const C10U07L4_TEACHING = {
  workedExample:
    "Line A passes through (0, 2) and (2, 6): slope = (6 - 2) / (2 - 0) = 2. Line B passes through (0, -1) and (1, 1): slope = (1 - (-1)) / (1 - 0) = 2. The slopes are equal, so the lines climb identically and never meet - they are parallel. (Same slope but different starting points: if two lines had the same slope AND a shared point, they would be the same line, not two parallels.)",
  selfExplanation: {
    prompt: "Parallel lines must have equal slopes because...",
    choices: [
      "Equal slopes mean equal steepness and direction, so the gap between the lines never changes",
      "Parallel is just what we call any two straight lines",
    ],
    answer: "Equal slopes mean equal steepness and direction, so the gap between the lines never changes",
  },
  paired:
    "Line C has slope -3/2. A line through (0, 5) with slope -3/2 - parallel to C or not? -> Parallel - the slopes are equal (-3/2).",
  faded:
    "\"A line parallel to a line with slope 5 has slope ___.\" -> 5",
};

export const C10U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line has slope 5/3. What is the slope of any line parallel to it?",
    answer: "5/3",
    hints: [
      "Parallel lines share which property of slope?",
      "Equal slopes.",
      "The parallel slope is 5/3.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A line has slope -4. What is the slope of a line perpendicular to it?",
    answer: "1/4",
    hints: [
      "Perpendicular slopes are negative reciprocals - flip and change sign.",
      "-4 = -4/1; flip -> -1/4; change sign -> 1/4.",
      "Perpendicular slope = 1/4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which line is perpendicular to y = 2x + 1?",
    choices: ["y = 2x - 3", "y = -1/2 x + 4", "y = -2x + 1", "y = 1/2 x"],
    answer: "y = -1/2 x + 4",
    hints: [
      "The given slope is 2; a perpendicular slope must be its negative reciprocal.",
      "Negative reciprocal of 2 is -1/2. The first option has the same slope (parallel), the third only changes the sign, the fourth only flips.",
      "y = -1/2 x + 4.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Line A passes through (0, 0) and (3, 6). Line B passes through (0, 4) and (2, 8). Are they parallel?",
    answer: "Yes - slope of A = (6 - 0) / (3 - 0) = 2; slope of B = (8 - 4) / (2 - 0) = 2; equal slopes -> parallel.",
    accept: ["Yes - both slopes are 2", "Yes, parallel"],
    hints: [
      "You need both slopes before you can judge.",
      "A: 6 / 3 = 2. B: 4 / 2 = 2.",
      "Equal slopes, different lines -> parallel.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Line C passes through (1, 1) and (4, 7). Line D passes through (0, 3) and (6, 0). Are they perpendicular?",
    answer: "Yes - slope of C = (7 - 1) / (4 - 1) = 2; slope of D = (0 - 3) / (6 - 0) = -1/2; product 2 x (-1/2) = -1 -> perpendicular.",
    accept: ["Yes - slopes 2 and -1/2 have product -1", "Yes, perpendicular"],
    hints: [
      "Compute both slopes, then use the product test.",
      "C: 6 / 3 = 2. D: -3 / 6 = -1/2.",
      "2 x (-1/2) = -1 -> perpendicular.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A roof brace must run perpendicular to a beam whose slope is 0 (the beam is horizontal). What is the slope of the brace?",
    answer: "Undefined - the brace is vertical. A horizontal line (slope 0) and a vertical line (slope undefined) are the special perpendicular pair.",
    accept: ["Undefined", "Undefined - the brace is vertical"],
    hints: [
      "Perpendicular to horizontal means... picture a right angle with a flat line.",
      "The other line must stand straight up.",
      "Vertical line -> slope undefined.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Line P passes through (0, -1) and (4, 7). Line Q passes through (2, 3) and is parallel to P. Find Q's slope, and give another point on Q.",
    answer: "Slope of P = (7 - (-1)) / (4 - 0) = 2, so Q's slope is 2; another point on Q is (3, 5)",
    accept: ["Slope 2; (3, 5)", "2; (3, 5)"],
    hints: [
      "Q's slope equals P's slope - compute P's first.",
      "P: rise 8, run 4 -> slope 2.",
      "From (2, 3), step run 1 / rise 2 -> (3, 5).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee says lines with slopes 3 and -3 are perpendicular \"because the signs are opposite.\" Find and correct his error.",
    answer: "Opposite signs are not enough - perpendicular slopes must be negative RECIPROCALS. The product 3 x (-3) = -9, not -1, so these lines are not perpendicular. A line perpendicular to slope 3 has slope -1/3.",
    accept: ["Not perpendicular - the product is -9, not -1; the perpendicular slope is -1/3", "Lee is wrong; perpendicular to 3 is -1/3"],
    hints: [
      "Run the product test on Lee's pair.",
      "3 x (-3) = -9, not -1.",
      "The perpendicular slope is -1/3 (flip 3 to 1/3, then change the sign).",
    ],
  },
  {
    n: 9, type: "short",
    question: "Classify the pair: lines with slopes -2/3 and 3/2. Parallel, perpendicular, or neither?",
    answer: "Perpendicular - they are negative reciprocals: (-2/3) x (3/2) = -1.",
    accept: ["Perpendicular", "Perpendicular - product is -1"],
    hints: [
      "Try the product test.",
      "(-2/3) x (3/2) = -6/6 = -1.",
      "Product -1 -> perpendicular.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Line A passes through (1, 2) and (5, 10). Line B passes through (2, 6) and (6, 4). Are A and B parallel, perpendicular, or neither? Show both slopes.",
    answer: "Perpendicular. Slope of A = (10 - 2) / (5 - 1) = 2. Slope of B = (4 - 6) / (6 - 2) = -1/2. Product 2 x (-1/2) = -1 -> perpendicular.",
    accept: ["Perpendicular - slopes 2 and -1/2", "Perpendicular"],
    hints: [
      "Neither guess nor eyeball - compute both slopes.",
      "A: 8 / 4 = 2. B: -2 / 4 = -1/2.",
      "The slopes are negative reciprocals (product -1) -> perpendicular.",
    ],
  },
];
