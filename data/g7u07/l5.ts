// Lesson G7U07 L5 - transcribed from curriculum/content/G7U07-L5-area-of-a-circle.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L5_GOAL =
  "I can find the area of a circle with A = πr², squaring the radius first.";

export const G7U07L5_VOCAB = [
  { term: "Area", def: "the amount of surface a shape covers, measured in SQUARE units (cm2, m2): how many unit squares fit inside." },
  { term: "r^2 (\"r squared\")", def: "the radius multiplied by itself: r^2 = r x r. For r = 5, r^2 = 25 - it is NOT 2 x r." },
  { term: "Square units", def: "the unit of area, written with a small 2: cm2. Circumference is a length (cm); area is a covering (cm2). Never mix them." },
];

export const G7U07L5_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "A circle has radius 5 cm. Find its area. Step 1: Picture the square built on the radius: 5 by 5 = 25 cm2. The circle's area is π copies of that square - a little more than 3 of them. Step 2: A = πr^2 = 3.14 x (5 x 5) = 3.14 x 25. Step 3: A = 78.5 cm2. Sanity check: a bit more than 3 x 25 = 75 - it fits, and the unit is cm2, because area is a covering. Say it plainly: SQUARE FIRST, then multiply by π. r^2 means r x r, never r x 2.",
  selfExplanation: {
    prompt: "For r = 6, the value of r^2 is...",
    choices: ["12", "36"],
    answer: "36",
  },
  paired: "Radius 3 cm -> A = 3.14 x 9 = 28.26 cm2",
  faded:
    "\"Radius 8 cm: A = 3.14 x (8 x 8) = 3.14 x ___ = ___ cm2\" -> 64; 200.96 cm2",
  visuals: {
    workedExample: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      radiusSquare: true,
      caption: "The square on the radius is 5 × 5 = 25 cm². The circle's area is π of those squares: 3.14 × 25 = 78.5 cm².",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      radiusSquare: true,
      caption: "Square first: 3 × 3 = 9. Then × π: 28.26 cm².",
    },
  },
};

export const G7U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle has radius 4 cm. Find its area. (Use π ≈ 3.14.)",
    answer: "50.24 cm2", accept: ["50.24 cm²", "50.24", "50.24 square cm"],
    hints: [
      "Area formula: square first. What is 4^2?",
      "A = 3.14 x (4 x 4) = 3.14 x 16.",
      "A = 50.24 cm2.",
    ],
    wrongFeedback:
      "Square first, then multiply by π: A = 3.14 x (4 x 4) = 3.14 x 16 = 50.24 cm2. The unit is cm2 - area is a covering, not a length.",
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 10 m. Find its area. (Use π ≈ 3.14.)",
    answer: "314 m2", accept: ["314 m²", "314", "314 square m"],
    hints: [
      "r^2 for r = 10?",
      "A = 3.14 x 100.",
      "A = 314 m2.",
    ],
    wrongFeedback:
      "r^2 = 10 x 10 = 100, so A = 3.14 x 100 = 314 m2. r^2 means r x r - for r = 10 that is 100, not 20.",
  },
  {
    n: 3, type: "mc",
    question: "A circle has diameter 6 cm. Its area is:",
    choices: ["18.84 cm2", "28.26 cm2", "113.04 cm2", "37.68 cm2"], answer: "28.26 cm2",
    hints: [
      "Halve the diameter first - what is r? Then which formula and which unit?",
      "r = 3, so A = 3.14 x 9. The first choice is the CIRCUMFERENCE (3.14 x 6) wearing area's units - reject it.",
      "A = 28.26 cm2 - the second choice. (113.04 used the diameter as r; 37.68 is 2 x the circumference.)",
    ],
    wrongFeedback:
      "Area is a covering, so its unit carries the square: cm2. A plain cm answer is a length - that is circumference territory. And A = πr^2 runs on the RADIUS: halve a given diameter before you square anything.",
  },
  {
    n: 4, type: "short",
    question: "A circular rug has radius 2 m. How much floor does it cover? (Use π ≈ 3.14.)",
    answer: "12.56 m2", accept: ["12.56 m²", "12.56", "12.56 square m"],
    hints: [
      "\"How much floor does it cover\" - area or circumference?",
      "A = 3.14 x (2 x 2) = 3.14 x 4.",
      "A = 12.56 m2.",
    ],
    wrongFeedback:
      "Covering means area: A = 3.14 x (2 x 2) = 3.14 x 4 = 12.56 m2. Square the radius first, then multiply by π.",
  },
  {
    n: 5, type: "short",
    question: "A circle has radius 7 cm. Find its area. (Use π ≈ 3.14.)",
    answer: "153.86 cm2", accept: ["153.86 cm²", "153.86", "153.86 square cm"],
    hints: [
      "Square 7 first.",
      "A = 3.14 x 49.",
      "A = 153.86 cm2.",
    ],
    wrongFeedback:
      "Square 7 first: r^2 = 49, so A = 3.14 x 49 = 153.86 cm2. Multiplying 3.14 x 7 directly skips the squaring - that is the circumference move, not area.",
  },
  {
    n: 6, type: "mc",
    question: "In the formula A = πr^2, the part r^2 means:",
    choices: ["r x 2", "r x r", "r + r", "2 x π"], answer: "r x r",
    hints: [
      "The small raised 2 is an exponent - what does an exponent count?",
      "It counts how many times r is used as a factor: r^2 = r x r.",
      "r x r - the second choice.",
    ],
    wrongFeedback:
      "r^2 means r x r - the radius used as a factor twice. Multiplying by 2 is the DIAMETER move; it does not belong in the area formula.",
  },
  {
    n: 7, type: "short",
    question: "A pizza has diameter 20 cm. Find the area of the pizza's top surface. (Use π ≈ 3.14.)",
    answer: "314 cm2", accept: ["314 cm²", "314", "314 square cm"],
    hints: [
      "Diameter given - what must happen before the formula?",
      "Halve first: r = 10, then square: r^2 = 100.",
      "A = 3.14 x 100 = 314 cm2.",
    ],
    wrongFeedback:
      "Halve the diameter before the formula: r = 10, r^2 = 100, A = 3.14 x 100 = 314 cm2. Squaring the diameter (20) instead of the radius inflates the answer four times over.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dan's problem: \"Find the area of a circle with radius 5 cm.\" Dan writes: A = 3.14 x 5 x 2 = 31.4 cm2. Find Dan's mistake and write the correct area.",
    answer:
      "78.5 cm2 - Dan multiplied the radius by 2 instead of squaring it; he used the circumference move (doubling) inside the area formula. r^2 = 5 x 5 = 25, so A = 3.14 x 25 = 78.5 cm2. (His 31.4 is actually the circle's circumference in cm, not its area.)",
    accept: ["78.5 cm2", "78.5 cm²", "78.5"],
    hints: [
      "Look at Dan's middle step: 5 x 2. Area needs r^2 - what should replace x 2?",
      "r^2 = 5 x 5 = 25. Also check his unit claim: 31.4 with cm2 - 31.4 cm is this circle's circumference.",
      "Correct: A = 3.14 x 25 = 78.5 cm2.",
    ],
    wrongFeedback:
      "r^2 means r x r - the radius used as a factor twice. Multiplying by 2 is the DIAMETER move; it does not belong in the area formula. Dan's 31.4 was the circumference, not the area.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      radiusSquare: true,
      caption: "Dan doubled the radius (r × 2) instead of squaring it (r × r). His 31.4 is this circle's circumference — its area is 78.5 cm².",
    },
  },
  {
    n: 9, type: "short",
    question: "A circular garden bed has radius 6 m. The bed will be covered with soil. What area must the soil cover? (Use π ≈ 3.14.)",
    answer: "113.04 m2", accept: ["113.04 m²", "113.04", "113.04 square m"],
    hints: [
      "Covering -> which formula?",
      "A = 3.14 x (6 x 6) = 3.14 x 36.",
      "A = 113.04 m2.",
    ],
    wrongFeedback:
      "Covering means area: A = 3.14 x (6 x 6) = 3.14 x 36 = 113.04 m2. Square the radius first, then multiply by π.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - diameter given, full routine",
    question: "A circular cake board has diameter 20 cm. Find the area of its top surface. (Use π ≈ 3.14.)",
    answer: "314 cm2", accept: ["314 cm²", "314", "314 square cm"],
    hints: [
      "The formula needs r - what do you do to the diameter first?",
      "r = 10 cm; square it: r^2 = 100; then A = 3.14 x 100.",
      "A = 314 cm2.",
    ],
    wrongFeedback:
      "A = πr^2 runs on the RADIUS. You were given the diameter - halve it before you square anything. Squaring the diameter inflates the answer four times over.",
  },
];
