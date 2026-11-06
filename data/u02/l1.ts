// Lesson L1 — transcribed from curriculum/content/U02-L1-factors-and-building-products.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U02L1_GOAL =
  "I can find all the factor pairs of a number using arrays and a factor rainbow, and I can build the same product in different ways by regrouping.";

export const U02L1_VOCAB = [
  { term: "Product", def: "the result of multiplying. In 3 × 4 = 12, the product is 12." },
  { term: "Factor", def: "a number that is multiplied. In 3 × 4 = 12, the factors are 3 and 4." },
  { term: "Factor pair", def: "two factors that multiply to give a product, like 3 and 4 for 12." },
  { term: "Array", def: "dots or tiles arranged in equal rows and columns, like 3 rows of 4." },
];

export const U02L1_TEACHING = {
  workedExample:
    "Find all the factor pairs of 12. Build each pair as an array: 1 row of 12, 2 rows of 6, 3 rows of 4. Turning an array on its side gives the same pair (4 rows of 3 is the pair 3 and 4 again), so stop when the pairs start repeating. Rainbow: write the pairs as arcs — 1–12, 2–6, 3–4. The rainbow is complete. The factor pairs of 12 are (1, 12), (2, 6), (3, 4).",
  selfExplanation: {
    prompt: "Why isn't 5 a factor of 12?",
    choices: [
      "5 is too small",
      "No whole number of rows of 5 makes exactly 12 — 5 × 2 = 10 and 5 × 3 = 15, so 5 never lands on 12",
      "5 is an odd number",
    ],
    answer: "No whole number of rows of 5 makes exactly 12 — 5 × 2 = 10 and 5 × 3 = 15, so 5 never lands on 12",
  },
  paired: "Find all the factor pairs of 16. → (1, 16), (2, 8), (4, 4)",
  faded: "“Factor pairs of 20: 1 × 20, 2 × 10, and ___ × ___.” → 4 × 5, so the pairs are (1, 20), (2, 10), (4, 5)",
  visuals: {
    workedExample: {
      kind: "array", layout: "grid", rows: 3, cols: 4, turnWith: { rows: 4, cols: 3 },
      caption: "12 builds whole arrays from its pairs — here 3 rows of 4, turned to 4 rows of 3. Every factor has a partner: 1 × 12, 2 × 6, 3 × 4, so the factor pairs of 12 are (1, 12), (2, 6), (3, 4).",
    } satisfies VisualSpec,
    paired: {
      kind: "array", layout: "grid", rows: 4, cols: 4,
      caption: "16 as a perfect square: 4 rows of 4. Its pairs are 1 × 16, 2 × 8, 4 × 4 — the square pair counts once, so the factor pairs of 16 are (1, 16), (2, 8), (4, 4).",
    } satisfies VisualSpec,
  },
};

export const U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factor pairs of 18.",
    answer: "(1, 18), (2, 9), (3, 6)",
    accept: ["1 × 18, 2 × 9, 3 × 6", "1x18, 2x9, 3x6", "(1,18), (2,9), (3,6)"],
    hints: [
      "Start the rainbow at 1 — what pairs with it?",
      "Build arrays: 2 rows work (2 × 9); do 4 or 5 rows land exactly on 18?",
      "Pairs in order: 1 × 18, 2 × 9, 3 × 6. After 3 the pairs repeat, so the rainbow is complete.",
    ],
    wrongFeedback:
      "A pair is only finished when the two numbers multiply to 18. Work the rainbow in order — 1 × 18, 2 × 9, 3 × 6 — and stop when the small numbers start repeating: the pairs are (1, 18), (2, 9), (3, 6).",
    visual: {
      kind: "array", layout: "grid", rows: 3, cols: 6,
      caption: "One pair for 18: 3 rows of 6. Keep pairing — every whole array you can build names two more factors of 18.",
    },
  },
  {
    n: 2, type: "short",
    question: "How many factors does 32 have? List them to check.",
    answer: "6 factors: 1, 2, 4, 8, 16, 32",
    accept: ["6 factors: 1, 2, 4, 8, 16, 32", "6: 1, 2, 4, 8, 16, 32", "6 factors - 1, 2, 4, 8, 16, 32"],
    hints: [
      "How many factor pairs does 32 have? Each pair gives two factors.",
      "Rainbow: 1–32, 2–16, 4–8. Three pairs, none repeated in the middle.",
      "3 pairs × 2 = 6 factors: 1, 2, 4, 8, 16, 32.",
    ],
    wrongFeedback:
      "Count pairs first, then double: 32's rainbow is 1–32, 2–16, 4–8 — three pairs and no repeated middle, so 3 × 2 = 6 factors: 1, 2, 4, 8, 16, 32.",
  },
  {
    n: 3, type: "mc",
    question: "Which is a factor pair of 28?",
    choices: ["3 and 9", "4 and 7", "5 and 6", "2 and 15"], answer: "4 and 7",
    hints: [
      "Multiply each pair — which product is 28?",
      "Arrays: 4 rows of 7 use exactly 28 tiles. 3 × 9 = 27, 5 × 6 = 30, 2 × 15 = 30 — none land on 28.",
      "4 × 7 = 28.",
    ],
    wrongFeedback:
      "Multiply every pair before you choose: 3 × 9 = 27, 5 × 6 = 30 and 2 × 15 = 30 all miss. Only 4 × 7 lands exactly on 28.",
  },
  {
    n: 4, type: "mc",
    question: "36 can be built as all of these EXCEPT:",
    choices: ["4 × 9", "3 × 12", "5 × 7", "6 × 6"], answer: "5 × 7",
    hints: [
      "Find each product. Which one isn't 36?",
      "5 × 7 makes a 5-by-7 array of 35 tiles — one tile short of 36.",
      "4 × 9 = 36, 3 × 12 = 36, 6 × 6 = 36, but 5 × 7 = 35.",
    ],
    wrongFeedback:
      "Three of the choices build 36; one builds something else. 5 × 7 = 35 — one tile short — so 5 × 7 is the pair that cannot build 36.",
  },
  {
    n: 5, type: "short",
    question: "A floor section is a rectangle made of 36 square tiles. List every different rectangle shape possible (rows × tiles in each row).",
    answer: "1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6",
    accept: ["1x36, 2x18, 3x12, 4x9, 6x6", "(1, 36), (2, 18), (3, 12), (4, 9), (6, 6)"],
    hints: [
      "Each rectangle shape is a factor pair of 36.",
      "Draw the arrays: a long strip, then 2-by-18, 3-by-12, 4-by-9, and a square.",
      "The pairs of 36 are (1, 36), (2, 18), (3, 12), (4, 9), (6, 6) — the square counts once.",
    ],
    wrongFeedback:
      "Every rectangle shape is a factor pair of 36, and the square counts once: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.",
  },
  {
    n: 6, type: "short",
    question: "A baker packs 30 muffins into boxes with the same number in every box and none left over. Give three possible box sizes, and how many boxes of each she would fill.",
    answer: "2 in a box → 15 boxes; 3 in a box → 10 boxes; 5 in a box → 6 boxes",
    accept: [
      "3 in a box → 10 boxes; 5 in a box → 6 boxes; 6 in a box → 5 boxes",
      "5 → 6 boxes, 6 → 5 boxes, 10 → 3 boxes",
      "2 → 15, 3 → 10, 5 → 6",
    ],
    hints: [
      "The box size must be a factor of 30. Which numbers divide 30 exactly?",
      "Rainbow of 30: 1–30, 2–15, 3–10, 5–6. Pick pairs from the rainbow.",
      "E.g. box size 5 pairs with 6 boxes, because 5 × 6 = 30.",
    ],
    wrongFeedback:
      "The box size and the number of boxes must be a factor pair of 30 — check your pair multiplies back to 30. From the rainbow 1–30, 2–15, 3–10, 5–6: for example, 2 in a box → 15 boxes; 3 in a box → 10 boxes; 5 in a box → 6 boxes.",
    visual: {
      kind: "array", layout: "grid", rows: 5, cols: 6,
      caption: "One packing of 30 muffins: 5 in a box, 6 boxes filled. Every factor pair of 30 is a box size with its number of boxes.",
    },
  },
  {
    n: 7, type: "short",
    question: "Show two ways to group 2 × 3 × 5, and give the product each time.",
    answer: "(2 × 3) × 5 = 6 × 5 = 30 and 2 × (3 × 5) = 2 × 15 = 30",
    accept: ["(2x3)x5 = 30 and 2x(3x5) = 30", "(2 × 3) × 5 = 30; 2 × (3 × 5) = 30"],
    hints: [
      "In the first way, which two factors are grouped? Multiply them first.",
      "Grouping changes the middle step, not the factors. The same three factors are used either way.",
      "(2 × 3) × 5 = 30; 2 × (3 × 5) = 30. Same product.",
    ],
    wrongFeedback:
      "Grouping changes the middle step, never the factors or the product. Both groupings use 2, 3 and 5 and land on the same product: (2 × 3) × 5 = 30 and 2 × (3 × 5) = 30.",
  },
  {
    n: 8, type: "short",
    question: "Write 48 as a product of three numbers, in two different ways.",
    answer: "48 = 2 × 4 × 6 and 48 = 3 × 4 × 4",
    accept: ["2x4x6 and 3x4x4", "48 = 2 × 3 × 8 and 48 = 2 × 2 × 12", "48 = 2 × 3 × 8 and 48 = 6 × 2 × 4"],
    hints: [
      "Start from a factor pair of 48, then break one factor into a pair.",
      "48 = 6 × 8; break 6 into 2 × 3 → 2 × 3 × 8. Or break 8 into 2 × 4 → 6 × 2 × 4.",
      "Check by multiplying back: 2 × 4 × 6 = 48 and 3 × 4 × 4 = 48.",
    ],
    wrongFeedback:
      "Build from a factor pair, then split one factor: each way must use three numbers that multiply back to 48. Two that work: 48 = 2 × 4 × 6 and 48 = 3 × 4 × 4.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Tom says: “The factor pairs of 24 are 1 × 24, 2 × 12, and 3 × 8 — that's all of them.” Find the pair Tom missed, and say how the rainbow shows it.",
    answer: "He missed 4 × 6. On the rainbow, after 3–8 the next small factor to test is 4, and 4 × 6 = 24, so the arc 4–6 belongs between 3 and 8.",
    accept: ["4 × 6", "(4, 6)", "4x6"],
    hints: [
      "Which whole numbers between 3 and 8 did Tom skip testing?",
      "Build a 4-row array: 4 × 6 lands exactly on 24 tiles.",
      "4 × 6 = 24, so (4, 6) is a factor pair Tom missed. A rainbow is only finished when the ends meet.",
    ],
    wrongFeedback:
      "Your rainbow isn't finished — the ends haven't met. Test every whole number in order; 4 × 6 = 24, so that arc belongs in.",
    visual: {
      kind: "array", layout: "grid", rows: 4, cols: 6,
      caption: "The pair Tom missed builds exactly: 4 rows of 6 land on 24 tiles, with none left over — 4 × 6 = 24.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — building products in many ways",
    question: "Build 60 as a product of three numbers, in two different ways.",
    answer: "60 = 3 × 4 × 5 (12 × 5 = 60) and 60 = 2 × 5 × 6 (10 × 6 = 60)",
    accept: ["60 = 2 × 3 × 10 and 60 = 3 × 4 × 5", "3x4x5 and 2x5x6", "60 = 2 × 3 × 10 and 60 = 2 × 5 × 6", "60 = 2 × 2 × 15 and 60 = 3 × 4 × 5", "60 = 2 × 2 × 15 and 60 = 2 × 3 × 10", "60 = 2 × 2 × 15 and 60 = 2 × 5 × 6", "2x2x15 and 3x4x5"],
    hints: [
      "Start with a factor pair of 60, like 6 × 10. How can you split one of those factors?",
      "Split 6 into 3 × 2: 60 = 2 × 3 × 10. Now start from a different pair, like 5 × 12, and split 12.",
      "60 = 3 × 4 × 5 and 60 = 2 × 5 × 6. Multiply each triple back to check it lands on 60.",
    ],
    wrongFeedback:
      "Split a factor pair, then split again from a different pair. From 6 x 10, splitting the 6 gives 2 x 3 x 10; from 5 x 12, splitting the 12 gives 3 x 4 x 5. Multiply each triple back - both must land exactly on 60.",
  },
];
