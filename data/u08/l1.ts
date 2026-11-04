// Lesson U08 L1 - transcribed from curriculum/content/U08-L1-area-of-a-parallelogram.md
import type { PracticeItem } from "../u04";

export const U08L1_GOAL =
  "I can find the area of a parallelogram by multiplying its base by its perpendicular height - and I can explain, with the rearrangement model, why the slanted side is not used.";

export const U08L1_VOCAB = [
  { term: "Area", def: "the amount of surface a shape covers, measured in square units (cm2, m2)." },
  { term: "Base", def: "the side of the parallelogram you choose as the bottom; any side can be the base." },
  { term: "Height", def: "the perpendicular distance from the base to the opposite side - a straight, square-corner drop, never measured along the slant." },
  { term: "Parallelogram", def: "a four-sided shape with both pairs of opposite sides parallel and equal." },
];

export const U08L1_TEACHING = {
  workedExample:
    "A parallelogram drawn on grid paper: base 8 cm, height 5 cm, slanted side about 5.4 cm. Step 1: Cut a right triangle off the left end, cutting straight down along the height (5 cm). Step 2: Slide that triangle to the right end. It fits exactly against the slanted side. Step 3: The new shape is a rectangle. Its length is the old base, 8 cm. Its width is the old height, 5 cm. Step 4: No squares were added or lost, so the areas are equal: Area of parallelogram = base x height = 8 x 5 = 40 cm2. Say it plainly: the slanted side disappears in the rearrangement - it is never used.",
  selfExplanation: {
    prompt: "Why do we multiply base x height, and not base x slanted side?",
    choices: [
      "The rearranged rectangle's sides are the base and the perpendicular height - the slant is not one of its sides",
      "The slanted side is longer, so it would give a bigger area",
    ],
    answer: "The rearranged rectangle's sides are the base and the perpendicular height - the slant is not one of its sides",
  },
  paired: "Base 7 cm, height 4 cm, slanted side 5 cm. -> A = 7 x 4 = 28 cm2",
  faded:
    "\"Base 9 cm, height 3 cm: A = 9 x ___ = ___ cm2\" -> 3; 27 cm2",
};

export const U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A parallelogram has base 12 cm and height 5 cm. Find its area.",
    answer: "60 cm2", accept: ["60 cm²", "60", "60 square cm"],
    hints: [
      "Which two lengths does the formula multiply?",
      "Picture the rectangle it rearranges into: 12 cm long, 5 cm wide.",
      "A = 12 x 5 = 60 cm2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A parallelogram has base 6 m and height 6 m. Find its area.",
    answer: "36 m2", accept: ["36 m²", "36", "36 square m"],
    hints: [
      "Base times what?",
      "The rearranged rectangle is 6 m by 6 m - a square of grid rows: 6 rows of 6.",
      "A = 6 x 6 = 36 m2.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A parallelogram has base 9 cm, height 4 cm, and slanted side 5 cm. Its area is:",
    choices: ["45 cm2", "36 cm2", "20 cm2", "13 cm2"], answer: "36 cm2",
    hints: [
      "One of the three lengths is a trap - which one?",
      "Cut and move the triangle: the rectangle is 9 cm by 4 cm, not 9 by 5.",
      "A = 9 x 4 = 36 cm2. (Option A uses the slanted side.)",
    ],
    wrongFeedback:
      "The slanted side is not the height. The height is the perpendicular distance from the base to the opposite side - the width of the rectangle the parallelogram rearranges into. Multiply base x height.",
  },
  {
    n: 4, type: "short",
    question: "A parallelogram-shaped garden bed has a base of 7 m and a height of 3 m. How much soil surface does it cover?",
    answer: "21 m2", accept: ["21 m²", "21", "21 square m"],
    hints: [
      "\"How much surface\" asks for which measurement?",
      "Rearranged, the bed is a 7 m by 3 m rectangle.",
      "A = 7 x 3 = 21 m2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A parallelogram has base 8.5 cm and height 4 cm. Find its area.",
    answer: "34 cm2", accept: ["34 cm²", "34", "34 square cm"],
    hints: [
      "Does a decimal base change the formula?",
      "The rearranged rectangle is 8.5 cm by 4 cm: 8 x 4 = 32, plus 0.5 x 4 = 2.",
      "A = 8.5 x 4 = 34 cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which parallelogram has an area of 48 cm2?",
    choices: ["Base 8 cm, height 5 cm", "Base 12 cm, height 4 cm", "Base 6 cm, height 6 cm", "Base 16 cm, height 2 cm"], answer: "Base 12 cm, height 4 cm",
    hints: [
      "What must base x height equal?",
      "Test each as a rectangle: 8 x 5 = 40; 12 x 4 = 48; 6 x 6 = 36; 16 x 2 = 32.",
      "Only B gives 48 cm2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A parallelogram-shaped road sign has a base of 1.5 m and a height of 0.8 m. What is the area of the sign's face?",
    answer: "1.2 m2", accept: ["1.2 m²", "1.2", "1.2 square m"],
    hints: [
      "Which formula, and which two numbers?",
      "Rearranged rectangle: 1.5 m by 0.8 m. Is it more than one 1 m x 1 m square? No: 1.5 x 0.8 is close to 1.5 x 1 = 1.5, a little less.",
      "A = 1.5 x 0.8 = 1.2 m2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi says: \"This parallelogram has base 10 cm, slanted side 7 cm, and height 6 cm, so its area is 10 x 7 = 70 cm2.\" Find Ravi's mistake and write the correct area.",
    answer: "60 cm2",
    accept: ["60 cm²", "60", "60 square cm", "Ravi multiplied by the slanted side; A = 10 x 6 = 60 cm2", "10 x 6 = 60 cm2"],
    hints: [
      "Rearrange Ravi's parallelogram in your head - which two lengths become the rectangle's sides?",
      "The rectangle is 10 cm by 6 cm; the 7 cm slant is cut away and moved, never a rectangle side.",
      "A = 10 x 6 = 60 cm2.",
    ],
    wrongFeedback:
      "The slanted side is not the height. The height is the perpendicular distance from the base to the opposite side - the width of the rectangle the parallelogram rearranges into. Multiply base x height.",
  },
  {
    n: 9, type: "short",
    question: "Two identical parallelogram tiles each have a base of 5 cm and a height of 4 cm. What is the total area of the two tiles?",
    answer: "40 cm2", accept: ["40 cm²", "40", "40 square cm"],
    hints: [
      "First find the area of one tile, or of both together?",
      "One tile rearranges to 5 cm by 4 cm = 20 cm2. Two tiles double it.",
      "2 x (5 x 4) = 2 x 20 = 40 cm2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - same area, different shape",
    question:
      "Parallelogram A has base 6 cm and height 8 cm. Parallelogram B has base 12 cm and height 4 cm. Which has the greater area, or are they equal?",
    answer: "They are equal - both are 48 cm2",
    accept: ["Equal", "They are equal", "Both are 48 cm2", "Both 48 cm2", "48 cm2 each", "They are equal - both are 48 cm²"],
    hints: [
      "Can you decide without computing both?",
      "Rearrange each: A becomes 6 by 8; B becomes 12 by 4. Count the grid squares in each.",
      "6 x 8 = 48 and 12 x 4 = 48 - the areas are equal.",
    ],
  },
];
