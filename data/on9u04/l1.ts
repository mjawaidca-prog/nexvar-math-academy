// Lesson ON9U04 L1 - ON G9 B3.2 (unit fractions and their relationship to
// other fractional amounts, including the use of measuring tools) and
// C4.3 (translate, reflect, and rotate lines defined by y = ax, and
// describe how each transformation affects the graphs and equations).
// One lesson in two parts: Part A measurement with unit fractions (items
// 1-5), Part B transforming lines y = ax (items 6-10).
import type { PracticeItem } from "../u04";
import type { ON9U04LessonData } from "./index";

export const ON9U04L1_GOAL =
  "I can measure amounts by counting unit fractions with measuring tools, and I can describe how changing, translating, reflecting or rotating a line y = ax changes its graph and equation.";

export const ON9U04L1_VOCAB = [
  { term: "Unit fraction", def: "a fraction with numerator 1, such as 1/4 or 1/10. Any fractional amount is a count of unit fractions: 3/4 is three 1/4 units." },
  { term: "Measuring with a unit fraction", def: "to measure an amount, count how many copies of the unit fraction fit into it: 3/2 cups measured with a 1/4-cup scoop takes 6 scoops." },
  { term: "Slope a in y = ax", def: "the constant a is the slope. Larger |a| means a steeper line through the origin; the sign of a decides whether the line rises (positive) or falls (negative) left to right." },
  { term: "Transformations of y = ax", def: "translating up by k gives y = ax + k; reflecting in the x-axis changes a to -a, giving y = -ax; rotating 90 degrees about the origin gives the perpendicular line." },
];

export const ON9U04L1_TEACHING: ON9U04LessonData["teaching"] = {
  workedExample:
    "Part A - unit fractions in measurement: a recipe needs 3/4 L of stock and the only measure is a 1/4 L cup. Count the unit fractions: 3/4 is three copies of 1/4, so the cup is used 3 times. In general, divide the amount by the unit fraction: (3/4) / (1/4) = 3. Part B - lines y = ax: start with y = 2x, a line through the origin with slope 2. Making a larger, y = 5x, makes the line steeper - it climbs 5 units for each 1 unit across instead of 2. Translating y = 2x up by 3 moves every point up 3 and gives y = 2x + 3 (same slope, no longer through the origin). Reflecting y = 2x in the x-axis flips it to fall instead of rise: y = -2x. Rotating y = 2x by 90 degrees about the origin gives the perpendicular line, whose slope is the negative reciprocal: y = -(1/2)x. Both parts use the same idea: describe a quantity or a graph by counting or scaling one basic unit.",
  selfExplanation: {
    prompt: "A cook measures 5/2 cups of flour using a 1/2-cup scoop. Why does the scoop get used 5 times?",
    choices: [
      "Because 5/2 is five copies of the unit fraction 1/2",
      "Because the scoop is the largest one in the kitchen",
      "Because recipes always use 5 scoops",
    ],
    answer: "Because 5/2 is five copies of the unit fraction 1/2",
  },
  paired:
    "How many 1/5-metre units are in 4/5 m of ribbon? -> 4/5 is four copies of 1/5, so there are 4 units. Check by division: (4/5) / (1/5) = 4.",
  faded:
    "Part A: 7/10 of a litre measured with a 1/10 L unit takes ___ units. Part B: the line y = 3x translated down by 2 has equation y = ___ - 2. -> 7; 3x",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 12], xStep: 1, yStep: 2,
      axisLabels: { x: "x", y: "y" },
      lines: [
        { p1: [0, 0], p2: [4, 8], tone: "a", label: "y = 2x" },
        { p1: [0, 0], p2: [2, 10], tone: "b", label: "y = 5x" },
      ],
      caption: "Two lines through the origin: y = 2x and the steeper y = 5x. Increasing a makes the line climb faster.",
    },
  },
};

export const ON9U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A recipe in London, Ontario needs 3/2 cups of milk. The only measure is a 1/4-cup scoop. How many scoops are needed?",
    answer: "6 scoops", accept: ["6", "six scoops", "six"],
    hints: [
      "Write 3/2 as a count of quarters: 3/2 = 6/4.",
      "Each scoop is one 1/4 unit.",
      "3/2 cups needs 6 scoops.",
    ],
    wrongFeedback: "3/2 = 6/4, which is six copies of the unit fraction 1/4, so 6 scoops are needed. Check: 6 x 1/4 = 6/4 = 3/2.",
  },
  {
    n: 2, type: "mc",
    question: "A board measures 5/8 m. How many 1/8-metre units is that?",
    choices: ["5 units", "8 units", "13 units"],
    answer: "5 units",
    hints: [
      "The numerator counts the unit fractions.",
      "5/8 is copies of 1/8 - count them.",
      "5/8 is five 1/8 units.",
    ],
    wrongFeedback: "5/8 is five copies of the unit fraction 1/8, so the board measures 5 units of 1/8 m.",
  },
  {
    n: 3, type: "short",
    question: "A ribbon is 2 1/2 m long. How many 1/2-metre units long is it?",
    answer: "5 units", accept: ["5", "five units", "five"],
    hints: [
      "Write 2 1/2 as halves: 2 1/2 = 5/2.",
      "Count the copies of 1/2.",
      "2 1/2 m is 5 units of 1/2 m.",
    ],
    wrongFeedback: "2 1/2 = 5/2, which is five copies of the unit fraction 1/2, so the ribbon is 5 units long.",
  },
  {
    n: 4, type: "mc",
    question: "A jug holds 7/10 L. Measured with a 1/10 L unit, the amount is...",
    choices: ["7 units", "10 units", "17 units"],
    answer: "7 units",
    hints: [
      "The numerator of a fraction counts its unit fractions.",
      "7/10 is built from the unit fraction 1/10.",
      "7/10 is 7 units of 1/10.",
    ],
    wrongFeedback: "Any fraction is a count of its unit fraction: 7/10 is seven copies of 1/10, so the jug holds 7 units.",
  },
  {
    n: 5, type: "short",
    question: "A tank is filled using a 1/5 L measure, and the measure is used 9 times. How much water is in the tank? Give your answer as a fraction or mixed number in litres.",
    answer: "9/5 L", accept: ["1 4/5 L", "1.8 L", "9/5", "1 4/5"],
    hints: [
      "Multiply the count by the unit fraction: 9 x 1/5.",
      "9 copies of 1/5 make 9/5.",
      "The tank holds 9/5 L = 1 4/5 L.",
    ],
    wrongFeedback: "9 uses of a 1/5 L measure give 9 x 1/5 = 9/5 L, which is 1 4/5 L.",
  },
  {
    n: 6, type: "mc",
    question: "Which line is steeper: y = 4x or y = x?",
    choices: ["y = 4x", "y = x", "They are equally steep"],
    answer: "y = 4x",
    hints: [
      "Steepness is the size of the slope a.",
      "y = 4x climbs 4 units for each 1 unit across; y = x climbs only 1.",
      "The larger slope is steeper: y = 4x.",
    ],
    wrongFeedback: "The slope of y = 4x is 4, so it climbs 4 units per 1 unit across, while y = x climbs only 1. The line y = 4x is steeper.",
  },
  {
    n: 7, type: "short",
    question: "The line y = 3x is reflected in the x-axis. Write the equation of the image line.",
    answer: "y = -3x", accept: ["y=-3x", "-3x"],
    hints: [
      "Reflecting in the x-axis changes the sign of every y-value.",
      "The slope changes sign: 3 becomes -3.",
      "The image is y = -3x.",
    ],
    wrongFeedback: "A reflection in the x-axis sends each point (x, y) to (x, -y), so the slope changes sign: y = 3x becomes y = -3x. The image line falls instead of rising.",
  },
  {
    n: 8, type: "short",
    question: "The line y = 5x is translated down by 2 units. Write the equation of the image line.",
    answer: "y = 5x - 2", accept: ["y=5x-2", "5x - 2"],
    gate: true, gateLabel: "Gate - transformed equation",
    hints: [
      "A translation down by 2 subtracts 2 from every y-value.",
      "The slope stays 5; only the constant changes.",
      "The image is y = 5x - 2.",
    ],
    wrongFeedback: "Translating down by 2 subtracts 2 from the equation while the slope stays the same: y = 5x becomes y = 5x - 2. The image is parallel to the original and no longer passes through the origin.",
  },
  {
    n: 9, type: "short",
    question: "The line y = x is rotated 90 degrees about the origin. The image line is perpendicular to y = x and still passes through the origin. Write the equation of the image line.",
    answer: "y = -x", accept: ["y=-x", "-x"],
    hints: [
      "A 90-degree rotation produces a perpendicular line through the same centre of rotation.",
      "Perpendicular slopes multiply to -1: the slope 1 becomes -1.",
      "The image is y = -x.",
    ],
    wrongFeedback: "Rotating about the origin keeps the line through the origin, and a 90-degree rotation makes it perpendicular. The perpendicular slope to 1 is -1 (the negative reciprocal), so the image is y = -x.",
  },
  {
    n: 10, type: "short",
    question: "Priya says y = (1/2)x is steeper than y = 2x. (a) Is Priya right? Answer yes or no. (b) Which line is steeper?",
    answer: "(a) No (b) y = 2x", accept: ["no; y = 2x", "No - y = 2x", "(a) No (b) y=2x"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: [
      "Compare the slopes: 1/2 versus 2.",
      "The larger slope climbs faster and is steeper.",
      "(a) No. (b) y = 2x.",
    ],
    wrongFeedback: "Steepness is the size of the slope. The slope 2 is larger than 1/2, so y = 2x climbs 2 units per step across while y = (1/2)x climbs only half a unit. Priya is wrong: (a) No, and (b) y = 2x is steeper.",
  },
];
