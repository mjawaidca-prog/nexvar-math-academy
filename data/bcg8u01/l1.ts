// Lesson BCG8U01 L1 - BC Grade 8 "perfect squares and cubes" + "square and cube roots" (the cube halves)
// Extends G8U02 (perfect squares and square roots) with the cube content BC names and Alberta omits.
import type { PracticeItem } from "../u04";
import type { BCG8U01LessonData } from "./index";

export const BCG8U01L1_GOAL =
  "I can list the perfect cubes to 1,000, find cube roots, and estimate a cube root by bracketing it between two perfect cubes.";

export const BCG8U01L1_VOCAB = [
  { term: "Perfect cube", def: "a number that is a whole number times itself three times: 125 = 5 x 5 x 5. The perfect cubes to 1,000 are 1, 8, 27, 64, 125, 216, 343, 512, 729, 1,000." },
  { term: "Cube (a power)", def: "n cubed, written n^3, means n x n x n: 4^3 = 4 x 4 x 4 = 64." },
  { term: "Cube root", def: "the number that, cubed, gives the number under the sign: the cube root of 125 is 5 because 5 x 5 x 5 = 125. Written with the symbol for cube root." },
  { term: "Bracketing", def: "estimating a root by finding the two perfect cubes it sits between: 100 sits between 64 (4^3) and 125 (5^3), so its cube root is between 4 and 5." },
];

export const BCG8U01L1_TEACHING: BCG8U01LessonData["teaching"] = {
  workedExample:
    "Estimate the cube root of 100. Step 1 (the cube family): 1, 8, 27, 64, 125, 216, ... Step 2 (bracket): 64 < 100 < 125, so the cube root of 100 sits between the cube root of 64 (which is 4) and the cube root of 125 (which is 5): it is between 4 and 5. Step 3 (refine): 100 is closer to 125 than to 64? The gap 64 to 125 is 61; 100 - 64 = 36, a bit more than halfway, so the cube root of 100 is about 4.6. Check: 4.6 x 4.6 x 4.6 = 97.336 — close to 100, so 4.6 is a good estimate. Say it plainly: a cube root undoes a cube, exactly the way a square root undoes a square — but with three identical factors, not two.",
  selfExplanation: {
    prompt: "Why is the cube root of 64 equal to 4, and not to 8?",
    choices: [
      "Because 64 divided by 16 is 4",
      "Because 4 is half of 8",
      "Because 4 x 4 x 4 = 64 — three 4s, while 8 is the SQUARE root (8 x 8 = 64)",
    ],
    answer: "Because 4 x 4 x 4 = 64 — three 4s, while 8 is the SQUARE root (8 x 8 = 64)",
  },
  paired: "Find the cube root of 216. -> 6, because 6 x 6 x 6 = 216",
  faded: "\"The cube root of 90 is between ___ and ___, because 4^3 = ___ < 90 < ___ = 5^3.\" -> 4; 5; 64; 125",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 150,
      step: 25,
      points: [
        { value: 64, label: "64 = 4^3" },
        { value: 100, label: "100" },
        { value: 125, label: "125 = 5^3" },
      ],
      caption: "100 sits between the perfect cubes 64 and 125, so its cube root sits between 4 and 5.",
    },
  },
};

export const BCG8U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Calculate 4^3.",
    answer: "64", accept: ["64"],
    hints: [
      "The exponent 3 means three identical factors.",
      "Write it out: 4 x 4 x 4.",
      "4 x 4 = 16, and 16 x 4 = 64.",
    ],
    wrongFeedback: "A cube uses the factor THREE times: 4^3 = 4 x 4 x 4 = 64 (not 4 x 3 = 12, and not 4 x 4 = 16).",
  },
  {
    n: 2, type: "short",
    question: "Find the cube root of 27.",
    answer: "3", accept: ["3"],
    hints: [
      "Ask: which number times itself three times gives 27?",
      "Try 3: 3 x 3 x 3.",
      "3 x 3 x 3 = 27, so the cube root of 27 is 3.",
    ],
    wrongFeedback: "Check by cubing: 3 x 3 x 3 = 27, so the cube root of 27 is 3.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect cube?",
    choices: ["36", "64", "81", "100"], answer: "64",
    hints: [
      "Run the cube family: 1, 8, 27, 64, 125... Which choice appears?",
      "36, 81, and 100 are perfect SQUARES. A perfect cube needs three identical factors.",
      "64 = 4 x 4 x 4 — it is on the cube list.",
    ],
    wrongFeedback: "36, 81, and 100 are perfect squares, not cubes. Only 64 = 4 x 4 x 4 is a perfect cube.",
  },
  {
    n: 4, type: "short",
    question: "Calculate 9^3.",
    answer: "729", accept: ["729"],
    hints: [
      "Write three factors of 9.",
      "9 x 9 = 81 first.",
      "81 x 9 = 729.",
    ],
    wrongFeedback: "9^3 = 9 x 9 x 9 = 81 x 9 = 729 (not 9 x 3 = 27).",
  },
  {
    n: 5, type: "short",
    question: "Find the cube root of 512.",
    answer: "8", accept: ["8"],
    hints: [
      "Run the cube family until you reach 512: 1, 8, 27, 64, 125, 216, 343, 512.",
      "512 is the 8th cube in the family: it is 8 cubed.",
      "8 x 8 x 8 = 512, so the cube root is 8.",
    ],
    wrongFeedback: "Check by cubing: 8 x 8 x 8 = 512, so the cube root of 512 is 8.",
  },
  {
    n: 6, type: "short",
    question: "Between which two whole numbers does the cube root of 50 lie? Write them like: 7 and 8.",
    answer: "3 and 4", accept: ["between 3 and 4", "3, 4"],
    hints: [
      "Find the perfect cubes just below and just above 50.",
      "3^3 = 27 and 4^3 = 64. Where does 50 sit?",
      "27 < 50 < 64, so the cube root of 50 is between 3 and 4.",
    ],
    wrongFeedback: "Bracket with cubes, not squares: 3^3 = 27 < 50 < 64 = 4^3, so the cube root of 50 lies between 3 and 4.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is NOT a perfect cube?",
    choices: ["8", "125", "200", "1,000"], answer: "200",
    hints: [
      "Run the cube family: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1,000.",
      "Three choices are on the list. One falls between two cubes.",
      "200 sits between 125 and 216 — it is not a cube.",
    ],
    wrongFeedback: "8 = 2^3, 125 = 5^3, and 1,000 = 10^3 are perfect cubes. 200 lies between 5^3 = 125 and 6^3 = 216, so it is not.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Zoe says: \"The cube root of 64 is about 21.3, because 64 / 3 is about 21.3.\" Find Zoe's mistake and give the correct cube root of 64.",
    answer: "4", accept: ["4", "A cube root is not division by 3. 4 x 4 x 4 = 64, so the cube root is 4."],
    hints: [
      "What operation undoes cubing? Is it dividing by 3?",
      "Test small numbers by cubing them: what is 4 x 4 x 4?",
      "4 x 4 x 4 = 64, so the cube root of 64 is 4.",
    ],
    wrongFeedback: "Dividing by the exponent is the classic trap: a cube root asks for the number used three times as a factor. 4 x 4 x 4 = 64, so the cube root of 64 is 4 — not 21.3.",
  },
  {
    n: 9, type: "short",
    question: "A cube-shaped box has a volume of 216 cubic centimetres. What is the length of one edge?",
    answer: "6 cm", accept: ["6", "6 centimetres"],
    hints: [
      "For a cube, volume = edge x edge x edge. So the edge is the cube root of the volume.",
      "Find the cube root of 216.",
      "6 x 6 x 6 = 216, so the edge is 6 cm.",
    ],
    wrongFeedback: "The edge is the cube root of the volume: 6 x 6 x 6 = 216, so one edge is 6 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Calculate 6^3. (b) Find the cube root of 1,000.",
    answer: "(a) 216 (b) 10", accept: ["216; 10", "(a) 216 (b) 10"],
    hints: [
      "For (a), multiply 6 by itself three times. For (b), ask which number cubed gives 1,000.",
      "(a) 6 x 6 = 36, then 36 x 6. (b) Try 10: 10 x 10 x 10.",
      "(a) 216. (b) 10.",
    ],
    wrongFeedback: "Part (a): 6^3 = 6 x 6 x 6 = 216. Part (b): 10 x 10 x 10 = 1,000, so the cube root of 1,000 is 10.",
  },
];
