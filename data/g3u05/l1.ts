// Lesson G3U05 L1 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
// Stage D split (2026-11-04): the original L1 taught three strategies in one
// lesson. It is now the multiply-in-parts lesson only; compensation lives in
// l6.ts (g3u05-6) and partitioning the dividend in l7.ts (g3u05-7).
// See panel/stage-d-g3u05-split.md for the full item mapping.
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L1_GOAL =
  "Stretch goal: I can use a fact I know to build a bigger one - I can multiply by breaking one number into parts: 6 × 14 is 6 × 10 and 6 × 4, then add the parts.";

export const G3U05L1_VOCAB = [
  { term: "Multiply in parts", def: "break one factor into parts, multiply each part, then add: 6 × 14 is 6 × 10 and 6 × 4." },
];

export const G3U05L1_TEACHING = {
  workedExample:
    "6 × 14. Step 1 (break 14 into parts): 14 = 10 + 4. Step 2 (multiply each part by 6): 6 × 10 = 60; 6 × 4 = 24. Step 3 (add the parts): 60 + 24 = 84. So 6 × 14 = 84.",
  selfExplanation: {
    prompt: "Why do we add 60 and 24?",
    choices: [
      "14 is 10 + 4, so both parts must be multiplied by 6, then put back together",
      "Adding is always the last step",
    ],
    answer: "14 is 10 + 4, so both parts must be multiplied by 6, then put back together",
  },
  paired: "7 × 12 -> 7 × 10 = 70; 7 × 2 = 14; 70 + 14 = 84",
  faded:
    "\"5 × 16: 5 × 10 = 50; 5 × 6 = ___; total = ___.\" -> 30; 80",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 6, cols: 14, splitCol: 10, caption: "The array splits after the 10th column: 6 × 10 = 60 and 6 × 4 = 24. No dots were lost: 60 + 24 = 84." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 7, cols: 12, splitCol: 10, caption: "7 × 12 splits into 7 × 10 = 70 and 7 × 2 = 14: 84." } satisfies VisualSpec,
    faded: { kind: "array", layout: "grid", rows: 5, cols: 16, splitCol: 10, caption: "5 × 16 splits into 5 × 10 and 5 × 6." } satisfies VisualSpec,
  },
};

export const G3U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply in parts: 6 × 15 = ___",
    answer: "90",
    visual: { kind: "array", layout: "grid", rows: 6, cols: 15, splitCol: 10, caption: "6 × 15 = 6 × 10 + 6 × 5 = 60 + 30 = 90." },
    hints: [
      "Which number is easier to break into parts, 6 or 15?",
      "15 = 10 + 5. Multiply 6 by each part: 6 × 10 and 6 × 5.",
      "The parts are 60 and 30 - now put them back together.",
    ],
    wrongFeedback:
      "Break 15 into 10 + 5: 6 × 10 = 60 and 6 × 5 = 30. Both parts count.",
  },
  {
    n: 2, type: "short",
    question: "Multiply in parts: 3 × 14 = ___",
    answer: "42",
    hints: [
      "Break 14 into 10 + 4.",
      "3 × 10 = 30 and 3 × 4 = 12.",
      "Add the parts: 30 + 12.",
    ],
    wrongFeedback:
      "14 is 10 + 4: 3 × 10 = 30 and 3 × 4 = 12. Both parts count.",
  },
  {
    n: 3, type: "short",
    question: "Multiply in parts: 5 × 13 = ___",
    answer: "65",
    hints: [
      "Which number is easier to break into parts, 5 or 13?",
      "13 = 10 + 3. Multiply 5 by each part: 5 × 10 and 5 × 3.",
      "The parts are 50 and 15 - now put them back together.",
    ],
    wrongFeedback:
      "Break 13 into 10 + 3: 5 × 10 = 50 and 5 × 3 = 15. Both parts count.",
  },
  {
    n: 4, type: "mc",
    question: "6 × 13 is easiest to compute as...",
    choices: ["6 × 10 + 6 × 3", "6 × 13 + 13", "60 × 3", "13 + 6"], answer: "6 × 10 + 6 × 3",
    hints: [
      "Multiplying in parts breaks ONE factor. Which choice breaks 13 and keeps the 6?",
      "13 splits into 10 + 3 - both parts still get multiplied by 6.",
      "Look for 6 × 10 and 6 × 3 together.",
    ],
    wrongFeedback:
      "Break 13 into 10 + 3, and multiply BOTH parts by 6: 6 × 10 + 6 × 3. The other choices change the problem.",
  },
  {
    n: 5, type: "short",
    question: "A baker packs muffins in boxes of 12. She fills 4 boxes. How many muffins are there?",
    answer: "48 muffins", accept: ["48"],
    hints: [
      "Boxes of equal size - is this adding or multiplying?",
      "4 × 12: break 12 into 10 + 2.",
      "4 × 10 = 40 and 4 × 2 = 8 - add them.",
    ],
    wrongFeedback:
      "Equal boxes mean multiply: 4 × 12. Break 12 into 10 + 2: 40 + 8.",
  },
  {
    n: 6, type: "short",
    question: "Multiply in parts: 6 × 16 = ___",
    answer: "96",
    hints: [
      "Break 16 into 10 + 6.",
      "6 × 10 = 60 and 6 × 6 = 36.",
      "Add the parts: 60 + 36.",
    ],
    wrongFeedback:
      "16 is 10 + 6: 6 × 10 = 60 and 6 × 6 = 36. Both parts count.",
  },
  {
    n: 7, type: "short",
    question: "(Challenge) Multiply in parts: 4 × 19 = ___",
    answer: "76",
    hints: [
      "Break 19 into 10 and one more part. What is the other part?",
      "4 × 10 = 40 and 4 × 9 = 36.",
      "Add the two parts: 40 + 36.",
    ],
    wrongFeedback:
      "19 is 10 + 9: 4 × 10 = 40 and 4 × 9 = 36. Or use compensation: 4 × 20 - 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia computes 6 × 14 like this: \"6 × 10 = 60 and 6 × 4 = 24, so 6 × 14 = 60.\" Find Nia's mistake and give the correct product.",
    answer: "84", accept: ["Nia found both parts but never added them. The parts must be put back together: 60 + 24 = 84"],
    hints: [
      "Nia multiplied both parts. What step comes after multiplying the parts?",
      "Her two parts are 60 and 24. The strategy is not finished until they are combined.",
      "Add 60 and 24 to finish her work.",
    ],
    wrongFeedback:
      "Multiplying in parts has three steps: break, multiply each part, ADD the parts. Nia stopped after step 2.",
  },
  {
    n: 9, type: "short",
    question: "(Challenge) A gardener plants 6 rows of tomato plants. Each row has 13 plants. How many plants are there?",
    answer: "78 plants", accept: ["78"],
    visual: { kind: "array", layout: "grid", rows: 6, cols: 13, splitCol: 10, caption: "6 rows of 13 plants: 6 × 10 + 6 × 3 = 78 plants." },
    hints: [
      "13 plants in every row, 6 rows. Name the parts: groups = 6, in each group = 13. Which operation joins equal groups into a total?",
      "6 × 13: break 13 into 10 + 3.",
      "6 × 10 = 60 and 6 × 3 = 18 - add them.",
    ],
    wrongFeedback:
      "Equal rows mean multiply: 6 × 13. Break 13 into 10 + 3: 60 + 18.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Multiply in parts: 7 × 14 = ___",
    answer: "98",
    hints: [
      "Break 14 into 10 + 4.",
      "7 × 10 = 70 and 7 × 4 = 28.",
      "Add the parts: 70 + 28.",
    ],
    wrongFeedback:
      "14 is 10 + 4: 7 × 10 = 70 and 7 × 4 = 28. A must-pass answer needs both parts AND their sum.",
  },
];
