// Lesson L5 — transcribed from curriculum/content/U02-L5-powers-base-and-exponent.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U02L5_GOAL =
  "I can write repeated multiplication as a power, expand a power back into a multiplication, and find its value — and I can use powers to write prime factorizations the short way.";

export const U02L5_VOCAB = [
  { term: "Power", def: "a shorthand for repeated multiplication, like 3² (read “3 squared” or “3 to the power of 2”)." },
  { term: "Base", def: "the number being multiplied repeatedly. In 3², the base is 3." },
  { term: "Exponent", def: "the small raised number that counts how many copies of the base are multiplied. In 3², the exponent is 2." },
];

export const U02L5_TEACHING = {
  workedExample:
    "Write 3 × 3 as a power. The base is 3 (the number being multiplied). Count the copies: 2 copies. So 3 × 3 = 3² = 9. The array shows why it's called “squared”: 3 rows of 3 tiles. Now a cube: 2 × 2 × 2 has 3 copies of the base 2, so it is 2³ = 8 — the model is a 2-by-2-by-2 block of 8 unit cubes. Say the rule plainly: exponent = number of copies of the base in the multiplication.",
  selfExplanation: {
    prompt: "In 5³, what does the 3 tell you?",
    choices: [
      "Multiply 5 by 3",
      "There are 3 copies of 5 being multiplied: 5 × 5 × 5",
      "The answer is 3",
    ],
    answer: "There are 3 copies of 5 being multiplied: 5 × 5 × 5",
  },
  paired: "Write 6 × 6 × 6 as a power and find its value. → 6³ = 216",
  faded: "“10 × 10 = 10^___, and its value is ___.” → Exponent 2; value 100",
  visuals: {
    workedExample: {
      kind: "array", layout: "grid", rows: 3, cols: 3, cell: "tile",
      caption: "3 × 3 = 3² = 9: three rows of three tiles — the array is why this power is called 'squared'. The exponent counts the copies of the base: 2 copies of 3.",
    } satisfies VisualSpec,
  },
};

export const U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 4 × 4 × 4 as a power, and find its value.",
    answer: "4³ = 64",
    accept: ["4^3 = 64", "4^3", "64"],
    hints: [
      "What is the base, and how many copies of it are there?",
      "Picture the cube model: a 4-by-4-by-4 block. The exponent counts the copies — 3 of them.",
      "4³ = 4 × 4 × 4 = 64.",
    ],
    wrongFeedback:
      "The exponent counts copies — it isn't multiplied in: three copies of 4 gives 4³ = 4 × 4 × 4 = 64.",
  },
  {
    n: 2, type: "short",
    question: "Expand 5² and find its value.",
    answer: "5 × 5 = 25",
    accept: ["5 x 5 = 25", "25", "5² = 25", "5^2 = 25"],
    hints: [
      "How many copies of the base does the exponent ask for?",
      "Array: 5 rows of 5 tiles. Count or multiply.",
      "5² = 5 × 5 = 25.",
    ],
    wrongFeedback:
      "Expand before you evaluate: 5² means two copies of 5, so 5 × 5 = 25.",
    visual: {
      kind: "array", layout: "grid", rows: 5, cols: 5, cell: "tile",
      caption: "5² is a square array: 5 rows of 5 tiles. Count the tiles to find the value of the power.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The value of 2⁴ is:",
    choices: ["8", "16", "6", "32"], answer: "16",
    hints: [
      "Expand first: how many 2s are multiplied?",
      "Double in stages: 2, 4, 8, 16 — that's four copies of 2 used. (8 used only three copies; 32 used five.)",
      "2⁴ = 2 × 2 × 2 × 2 = 16.",
    ],
    wrongFeedback:
      "Count the copies in the expansion: 2⁴ is four 2s — 2 × 2 × 2 × 2 = 16. (8 stops at three copies; 32 uses five.)",
  },
  {
    n: 4, type: "mc",
    question: "Which power equals 27?",
    choices: ["3²", "9²", "3³", "2³"], answer: "3³",
    hints: [
      "Expand each choice — which expansion lands on 27?",
      "Cube model: a 3-by-3-by-3 block holds 27 unit cubes. 3² is a flat 3-by-3 array (9), 2³ is 8, 9² is 81.",
      "3³ = 3 × 3 × 3 = 27.",
    ],
    wrongFeedback:
      "Expand each power and compare: 3² = 9, 9² = 81, 2³ = 8 — only 3³ = 3 × 3 × 3 = 27 lands on 27.",
  },
  {
    n: 5, type: "short",
    question: "Write 7 × 7 as a power. Then write 10 × 10 × 10 as a power and find its value.",
    answer: "7² (= 49); 10³ = 1000",
    accept: ["7^2; 10^3 = 1000", "7² and 10³ = 1000", "7^2 = 49; 10^3 = 1000", "7² = 49; 10³ = 1000"],
    hints: [
      "In each multiplication, name the base and count its copies.",
      "First is a square array (7 by 7); second is a cube-style stack with 3 copies of 10.",
      "7 × 7 = 7² = 49. 10 × 10 × 10 = 10³ = 1000.",
    ],
    wrongFeedback:
      "Name the base and count copies in each: 7 × 7 is two copies → 7² = 49; 10 × 10 × 10 is three copies → 10³ = 1000.",
    visual: {
      kind: "array", layout: "grid", rows: 7, cols: 7, cell: "tile",
      caption: "The first multiplication, 7 × 7, is a square array: 7 rows of 7 tiles — that is the power 7². The second multiplication has three copies of its base; count them the same way.",
    },
  },
  {
    n: 6, type: "short",
    question: "A square garden plot measures 6 m by 6 m. Write its area as a power, and give the area in square metres.",
    answer: "6² = 36 m²",
    accept: ["6^2 = 36 m²", "36 m²", "6² = 36", "36 square metres"],
    hints: [
      "Area of a square is side × side. Which two numbers multiply here?",
      "Tile model: 6 rows of 6 tiles — that's the square array for which power?",
      "6 × 6 = 6² = 36, so the area is 36 m².",
    ],
    wrongFeedback:
      "The garden's side times itself is a square: 6 × 6 = 6² = 36, so the area is 36 m².",
    visual: {
      kind: "array", layout: "grid", rows: 6, cols: 6, cell: "tile",
      caption: "The garden plot is a square array: 6 rows of 6 tiles. Its area is side times side — 6 × 6, written as the power 6².",
    },
  },
  {
    n: 7, type: "short",
    question: "A gift box is packed with sugar cubes in a block that is 3 cubes long, 3 cubes wide and 3 cubes high. Write the number of cubes as a power, and find how many cubes there are.",
    answer: "3³ = 27 cubes",
    accept: ["3^3 = 27", "27 cubes", "3³ = 27"],
    hints: [
      "How many copies of 3 are multiplied to fill the block?",
      "Build it in layers: one layer is 3 × 3 = 9 cubes, and there are 3 layers.",
      "3 × 3 × 3 = 3³ = 27.",
    ],
    wrongFeedback:
      "Fill the block in layers: 3 × 3 = 9 cubes per layer, 3 layers — three copies of 3 multiplied: 3³ = 27 cubes.",
  },
  {
    n: 8, type: "short",
    question: "Write 64 as a power in two different ways.",
    answer: "8² = 64 and 2⁶ = 64",
    accept: ["8^2 = 64 and 2^6 = 64", "4³ = 64 and 8² = 64", "4^3 = 64 and 2^6 = 64", "8² and 4³"],
    hints: [
      "Try 64 as a square first: which number times itself gives 64?",
      "Now as a cube or a doubling chain: 2, 4, 8, 16, 32, 64 — how many 2s in that chain? The factor tree of 64 is all 2s.",
      "8² = 64 and 2⁶ = 64 (also 4³ = 64).",
    ],
    wrongFeedback:
      "64 wears several powers: as a square it is 8², as a doubling chain of six 2s it is 2⁶ (4³ works too). Check each by expanding: 8 × 8 = 64 and 2 × 2 × 2 × 2 × 2 × 2 = 64.",
    visual: {
      kind: "array", layout: "grid", rows: 8, cols: 8, cell: "tile",
      caption: "64 as a square array: 8 rows of 8 tiles — one way to write 64 as a power. The other way uses a longer chain of copies of a smaller base.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Kim says: “3² = 6, because 3 × 2 = 6.” Find Kim's mistake and give the correct value.",
    answer: "The exponent is not multiplied by the base — it counts copies of the base. 3² = 3 × 3 = 9.",
    accept: ["3² = 9", "9", "3^2 = 3 x 3 = 9"],
    hints: [
      "What job does the small raised 2 do in a power?",
      "Draw the array: 3² is 3 rows of 3 tiles. Count the tiles — is it 6 or 9?",
      "3² means two copies of 3 multiplied: 3 × 3 = 9. (3 × 2 = 6 is a different calculation altogether.)",
    ],
    wrongFeedback:
      "The exponent is not a multiplier — it counts copies. 3² is 3 × 3 = 9. Build the array and count the tiles.",
    visual: {
      kind: "array", layout: "grid", rows: 3, cols: 3, cell: "tile",
      caption: "Draw Kim's power as an array: 3² is 3 rows of 3 tiles. Count the tiles in the array — that count, not 3 × 2, is the value of 3².",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — powers inside a prime factorization",
    question: "Write the prime factorization of 72 using powers.",
    answer: "72 = 2³ × 3²",
    accept: ["2³ × 3²", "2^3 x 3^2", "2^3 × 3^2", "2 × 2 × 2 × 3 × 3", "2 x 2 x 2 x 3 x 3"],
    hints: [
      "First get the ordinary prime factorization of 72 — tree or ladder.",
      "Tree: 72 → 8 × 9 → (2 × 2 × 2) × (3 × 3). Now count each prime's copies.",
      "Three 2s and two 3s → 72 = 2³ × 3². Expand back to check: 8 × 9 = 72. ✓",
    ],
    wrongFeedback:
      "Factorize first: 72 = 2 x 2 x 2 x 3 x 3. Powers count the copies - three 2s and two 3s - so 72 = 2³ x 3². Expand back to check: 8 x 9 = 72.",
  },
];
