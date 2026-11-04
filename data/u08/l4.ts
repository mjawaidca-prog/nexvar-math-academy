// Lesson U08 L4 - transcribed from curriculum/content/U08-L4-composite-area.md
import type { PracticeItem } from "../u04";

export const U08L4_GOAL =
  "I can find the area of a composite shape by splitting it into parallelograms and triangles I already know, finding each part's area, and adding - without counting any part twice.";

export const U08L4_VOCAB = [
  { term: "Composite shape", def: "a shape made by joining two or more simpler shapes." },
  { term: "Decompose", def: "to split a composite shape into simpler parts whose areas you can find." },
  { term: "Section", def: "one part of the split; each section is counted exactly once." },
];

export const U08L4_TEACHING = {
  workedExample:
    "A garden plot is made of two sections joined together: a rectangle 8 m long and 5 m wide, and next to it a parallelogram with base 8 m and height 3 m (the parallelogram sits on the rectangle's 8 m side). Step 1: Decompose. The split line is the shared 8 m side. Step 2: Rectangle: 8 x 5 = 40 m2. Parallelogram: 8 x 3 = 24 m2. Step 3: The sections do not overlap, so total area = 40 + 24 = 64 m2. Say it plainly: composite area is just area, one section at a time - then add.",
  selfExplanation: {
    prompt: "Why do we add the two section areas?",
    choices: [
      "The sections together cover the whole surface exactly once, so their areas add to the total",
      "Areas are always added, even for one shape",
    ],
    answer: "The sections together cover the whole surface exactly once, so their areas add to the total",
  },
  paired:
    "A house front: a rectangle 6 m wide and 3 m tall (walls), with a triangular roof of base 6 m and height 4 m on top. -> Walls 6 x 3 = 18 m2; roof 6 x 4 / 2 = 12 m2; total 30 m2",
  faded:
    "\"A mat: rectangle 12 cm x 5 cm plus a triangle with base 12 cm and height 2 cm. Rectangle = 60 cm2; triangle = 12 x 2 / 2 = ___ cm2; total = ___ cm2\" -> 12 cm2; 72 cm2",
};

export const U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A shape is made of a rectangle 9 cm x 5 cm joined to a triangle with base 9 cm and height 4 cm. Find the total area.",
    answer: "63 cm2", accept: ["63 cm²", "63", "63 square cm"],
    hints: [
      "How many sections, and what is each one?",
      "Shade them on the grid separately: rectangle 9 x 5; triangle sitting on its 9 cm base.",
      "45 + (9 x 4 / 2 = 18) = 63 cm2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A shape is made of a parallelogram with base 6 cm and height 4 cm joined to a rectangle 6 cm x 3 cm. Find the total area.",
    answer: "42 cm2", accept: ["42 cm²", "42", "42 square cm"],
    hints: [
      "Which formulas do the two sections need?",
      "Rearrange the parallelogram to 6 x 4; the rectangle is 6 x 3 - together a 6-wide strip.",
      "24 + 18 = 42 cm2.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A shape is a rectangle 10 cm x 6 cm with a triangle of base 10 cm and height 3 cm on top. The total area is:",
    choices: ["75 cm2", "90 cm2", "60 cm2", "45 cm2"], answer: "75 cm2",
    hints: [
      "Two sections - what is each area before you look at the options?",
      "Rectangle 60; triangle is half of a 10 x 3 parallelogram, which is 30 - so the triangle is 15.",
      "60 + 15 = 75 cm2. (Option B forgets to halve the triangle.)",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 10 x 3 / 2 = 15, not 30 - so the total is 60 + 15 = 75 cm2.",
  },
  {
    n: 4, type: "short",
    question: "A playground is a rectangle 20 m long and 12 m wide, with a triangular end section whose base is 12 m and height is 8 m. Find the total area of the playground.",
    answer: "288 m2", accept: ["288 m²", "288", "288 square m"],
    hints: [
      "Name the two sections and their dimensions.",
      "Rectangle: 20 x 12 = 240. Triangle stands on the 12 m end: half of 12 x 8.",
      "240 + 48 = 288 m2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A dollhouse front is a rectangle 10 cm x 7 cm with a triangular roof of base 10 cm and height 6 cm. Find the total area.",
    answer: "100 cm2", accept: ["100 cm²", "100", "100 square cm"],
    hints: [
      "Walls first or roof first - either way, list both before adding.",
      "Walls 10 x 7 = 70; roof is half of 10 x 6 = 60.",
      "70 + 30 = 100 cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A shape joins a parallelogram of base 8 cm and height 5 cm to a triangle of base 8 cm and height 5 cm. The total area is:",
    choices: ["80 cm2", "60 cm2", "40 cm2", "100 cm2"], answer: "60 cm2",
    hints: [
      "Same base and height - are the two sections the same area?",
      "Parallelogram 40; the triangle is its matching half, 20.",
      "40 + 20 = 60 cm2. (Option A counts the triangle as a whole parallelogram.)",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 8 x 5 / 2 = 20, not 40 - so the total is 40 + 20 = 60 cm2.",
  },
  {
    n: 7, type: "short",
    question: "A banner is a rectangle 3 m x 2 m with a triangular pennant joined along its 2 m side; the triangle's base is 2 m and its height is 1.5 m. Find the total area of fabric.",
    answer: "7.5 m2", accept: ["7.5 m²", "7.5", "7.5 square m"],
    hints: [
      "Which side do the two sections share? That is the triangle's base.",
      "Rectangle 3 x 2 = 6; triangle: half of 2 x 1.5.",
      "6 + 1.5 = 7.5 m2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon computes a shape made of a rectangle 8 cm x 5 cm and a triangle with base 8 cm and height 4 cm: \"Rectangle 40, triangle 8 x 4 = 32, total 72 cm2.\" Find Jon's mistake and write the correct total area.",
    answer: "56 cm2",
    accept: ["56 cm²", "56", "56 square cm", "Jon forgot to halve the triangular section; triangle = 8 x 4 / 2 = 16 cm2, total = 40 + 16 = 56 cm2", "40 + 16 = 56 cm2"],
    hints: [
      "Jon's rectangle is right. Check his triangle against the L3 model - what shape is 32 cm2 the area of?",
      "8 x 4 = 32 is the whole parallelogram; the section is one matching half of it.",
      "40 + 16 = 56 cm2.",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 8 x 4 / 2 = 16, not 32.",
  },
  {
    n: 9, type: "short",
    question: "A garden has two sections: a parallelogram bed with base 7 m and height 4 m, and a triangular bed with base 7 m and height 6 m. Find the total planting area.",
    answer: "49 m2", accept: ["49 m²", "49", "49 square m"],
    hints: [
      "Compute each bed separately - which one gets the / 2?",
      "Parallelogram 7 x 4 = 28; triangle is half of 7 x 6 = 42.",
      "28 + 21 = 49 m2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - three sections",
    question:
      "A fairground lot is made of three sections in a row: a rectangle 15 m x 8 m, a parallelogram with base 15 m and height 4 m, and a triangle with base 15 m and height 6 m. Find the total area.",
    answer: "225 m2", accept: ["225 m²", "225", "225 square m"],
    hints: [
      "List all three sections with their formulas before calculating anything.",
      "Rectangle 15 x 8 = 120; parallelogram 15 x 4 = 60; triangle is half of 15 x 6 = 90, so 45.",
      "120 + 60 + 45 = 225 m2.",
    ],
  },
];
