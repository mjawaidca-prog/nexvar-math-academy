// Lesson USG3U03 L2 - US G3 same perimeter / same area puzzles (CCSS 3.MD.D.8, final clause)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG3U03LessonData } from "./index";

export const USG3U03L2_GOAL =
  "I can draw and compare rectangles that have the same perimeter but different areas, and rectangles that have the same area but different perimeters.";

export const USG3U03L2_VOCAB = [
  { term: "Perimeter", def: "the distance around a figure: add all the side lengths." },
  { term: "Area", def: "the square units covering the inside of a figure: length times width for a rectangle." },
  { term: "Dimensions", def: "the side lengths of a rectangle, like 4 units by 6 units." },
  { term: "Same perimeter", def: "two figures whose distances around are equal, even if their shapes and areas differ." },
];

const SAME_PERIMETER_PAIR: VisualSpec = {
  kind: "polygons",
  shapes: [
    { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 units", "4 units", "6 units", "4 units"], label: "Rectangle A: 4 by 6" },
    { preset: "rectangle", w: 8, h: 2, sideLabels: ["8 units", "2 units", "8 units", "2 units"], label: "Rectangle B: 2 by 8" },
  ],
  caption: "Rectangle A is 4 by 6 and Rectangle B is 2 by 8. Both have perimeter 20 units, but they cover different amounts of space.",
};

export const USG3U03L2_TEACHING: USG3U03LessonData["teaching"] = {
  workedExample:
    "Compare two rectangles. Rectangle A is 4 by 6: perimeter = 4 + 6 + 4 + 6 = 20 units; area = 4 x 6 = 24 square units. Rectangle B is 2 by 8: perimeter = 2 + 8 + 2 + 8 = 20 units; area = 2 x 8 = 16 square units. The perimeters are THE SAME (20), but the areas are DIFFERENT (24 vs 16). Now flip it: Rectangle C is 3 by 8: area = 24 square units, the same as A, but perimeter = 3 + 8 + 3 + 8 = 22 units, different from A's 20. Lesson: perimeter measures the edge, area measures the inside - matching one does not force the other to match.",
  selfExplanation: {
    prompt: "Rectangles A and B have the same perimeter but different areas. How is that possible?",
    choices: [
      "Perimeter counts the edge, area counts the inside",
      "One of the perimeters must have been added wrong, because equal perimeters always force equal areas in every rectangle",
      "Longer rectangles always have more area",
    ],
    answer: "Perimeter counts the edge, area counts the inside",
  },
  paired:
    "Rectangle D is 3 by 5 (perimeter 16, area 15) and Rectangle E is 2 by 6 (perimeter 16, area 12). Which has the bigger area? -> Rectangle D, 15 square units vs 12",
  faded:
    "\"A 5 by 5 square: perimeter = ___ units, area = ___ square units.\" -> 20; 25",
  visuals: {
    workedExample: SAME_PERIMETER_PAIR,
  },
};

export const USG3U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A rectangle is 4 by 6, so its perimeter is 20 units. Which other rectangle also has perimeter 20 units?",
    choices: ["2 by 8", "3 by 8", "4 by 4", "7 by 7"], answer: "2 by 8",
    hints: [
      "Perimeter 20 means the two different sides add to 10.",
      "Check each pair of sides: which pair adds to 10?",
      "2 + 8 = 10, so its perimeter is 2 x 10.",
    ],
    wrongFeedback:
      "For perimeter 20, length + width must be 10. Only 2 by 8 qualifies (2 + 8 = 10). 3 by 8 gives perimeter 22, 4 by 4 gives 16, and 7 by 7 gives 28.",
  },
  {
    n: 2, type: "short",
    question: "What is the area of a 2 by 8 rectangle? Write the number of square units.",
    answer: "16", accept: ["16 square units"],
    hints: ["Area of a rectangle is length times width.", "Multiply 2 by 8.", "The product is the area."],
    wrongFeedback: "Area = 2 x 8 = 16 square units. (Its perimeter would be 20 units - a different measure.)",
  },
  {
    n: 3, type: "short",
    question: "What is the perimeter of a 3 by 7 rectangle? Write the number of units.",
    answer: "20", accept: ["20 units"],
    hints: ["Add all four sides: 3 + 7 + 3 + 7.", "Or double the sum of the two different sides: 2 x (3 + 7).", "3 + 7 = 10, and double 10 is the perimeter."],
    wrongFeedback: "Perimeter = 2 x (3 + 7) = 2 x 10 = 20 units. (Its area would be 21 square units.)",
  },
  {
    n: 4, type: "mc",
    question: "A rectangle is 4 by 6, so its area is 24 square units. Which other rectangle also has area 24 square units?",
    choices: ["3 by 8", "2 by 10", "5 by 5", "6 by 6"], answer: "3 by 8",
    hints: ["Multiply each pair and look for 24.", "3 x 8 = 24. Check that the others give different products.", "2 x 10 = 20, 5 x 5 = 25, 6 x 6 = 36."],
    wrongFeedback: "Only 3 by 8 multiplies to 24. The others give 20, 25 and 36 square units.",
  },
  {
    n: 5, type: "short",
    question: "What is the perimeter of a 3 by 8 rectangle? Write the number of units.",
    answer: "22", accept: ["22 units"],
    hints: ["Double the sum of the two different sides.", "3 + 8 = 11.", "Double 11."],
    wrongFeedback: "Perimeter = 2 x (3 + 8) = 2 x 11 = 22 units. Its area is 24 square units - the same area as a 4 by 6 rectangle, but a different perimeter.",
  },
  {
    n: 6, type: "short",
    question: "Rectangle A is 6 by 2 and Rectangle B is 4 by 3. Both have area 12 square units. What is the perimeter of Rectangle B? Write the number of units.",
    answer: "14", accept: ["14 units"],
    hints: ["Perimeter of B: double the sum of its sides, 4 + 3.", "4 + 3 = 7.", "Double 7."],
    wrongFeedback: "B's perimeter = 2 x (4 + 3) = 14 units. (A's perimeter is 16 units - same area, different perimeter.)",
  },
  {
    n: 7, type: "mc",
    question: "Which pair of rectangles has the same perimeter but different areas?",
    choices: [
      "4 by 6 and 2 by 8",
      "3 by 5 and 3 by 5",
      "2 by 4 and 3 by 6",
      "5 by 5 and 4 by 7",
    ],
    answer: "4 by 6 and 2 by 8",
    hints: [
      "Compute both perimeters and both areas for each pair.",
      "4 by 6: perimeter 20, area 24. 2 by 8: perimeter 20, area 16.",
      "Same perimeter (20), different areas (24 vs 16).",
    ],
    wrongFeedback:
      "4 by 6 and 2 by 8 both have perimeter 20, but areas 24 and 16. The identical pair matches in both measures; 2 by 4 (perimeter 12) vs 3 by 6 (perimeter 18) differ in perimeter; 5 by 5 (perimeter 20) vs 4 by 7 (perimeter 22) also differ in perimeter.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon says: \"If two rectangles have the same perimeter, they must have the same area.\" Is Jon correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Test Jon's claim with 4 by 6 and 2 by 8 from this lesson.",
      "Both have perimeter 20. Their areas are 24 and 16.",
      "One counterexample is enough to break a 'must' claim.",
    ],
    wrongFeedback:
      "Jon is not correct: 4 by 6 and 2 by 8 share perimeter 20 but have areas 24 and 16. Same perimeter does not force the same area.",
  },
  {
    n: 9, type: "short",
    question: "A long, thin rectangle is 9 by 1. What is its area? Write the number of square units.",
    answer: "9", accept: ["9 square units"],
    hints: ["Area is length times width.", "Multiply 9 by 1.", "Its perimeter is 20 - the same as a 4 by 6 rectangle - but its area is much smaller."],
    wrongFeedback: "Area = 9 x 1 = 9 square units. Its perimeter is 20 units, like a 4 by 6 rectangle with area 24 - shape matters for area.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangle has area 24 square units and whole-number sides. One side is 3 units. What is its perimeter? Write the number of units.",
    answer: "22", accept: ["22 units"],
    hints: [
      "Find the other side first: what times 3 makes 24?",
      "The other side is 8 units.",
      "Perimeter = 2 x (3 + 8).",
    ],
    wrongFeedback:
      "The other side is 24 / 3 = 8 units, so the perimeter is 2 x (3 + 8) = 22 units.",
  },
];
