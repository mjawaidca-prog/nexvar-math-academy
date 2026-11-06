// Lesson G5U04 L1 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U04L1_GOAL =
  "I can multiply two 2-digit numbers by splitting them into parts on an area model - and I can explain where every part of the answer comes from.";

export const G5U04L1_VOCAB = [
  { term: "Factor", def: "a number being multiplied. In 26 x 14, the factors are 26 and 14." },
  { term: "Product", def: "the answer to a multiplication. The product of 26 x 14 is 364." },
  { term: "Partial product", def: "the product of one part of a split factor. 26 x 10 = 260 is a partial product of 26 x 14." },
  { term: "Area model", def: "a rectangle whose side lengths are the factors; splitting the sides splits the rectangle into partial-product sections." },
];

export const G5U04L1_TEACHING = {
  workedExample:
    "Compute 26 x 14. Step 1: Split 14 into 10 + 4. Now there are two easier multiplications. Step 2: 26 x 10 = 260. (Multiplying by 10: every part of 26 shifts one place.) Step 3: 26 x 4 = 104. Step 4: Add the partial products: 260 + 104 = 364. Say it plainly: 26 x 14 means 26 groups of 14 - that is 26 groups of 10 plus 26 groups of 4. Nothing is lost by splitting; we just pay in two smaller bills.",
  selfExplanation: {
    prompt: "Why are we allowed to split 14 into 10 + 4?",
    choices: [
      "Splitting 14 into 10 + 4 lets you multiply the parts separately - 26 x 10 and 26 x 4",
      "Because 10 and 4 are easier numbers to say",
      "Because every two-digit number must be split before multiplying",
    ],
    answer: "Splitting 14 into 10 + 4 lets you multiply the parts separately - 26 x 10 and 26 x 4",
  },
  paired: "Compute 32 x 13 by splitting 13. -> 32 x 10 = 320; 32 x 3 = 96; 320 + 96 = 416.",
  faded:
    "\"21 x 15: 21 x 10 = 210; 21 x 5 = 105; total = ___\" -> 315",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 26, h: 10, label: "26 × 10", areaLabel: "260" },
        { preset: "rectangle", w: 26, h: 4, label: "26 × 4", areaLabel: "104" },
      ],
      sharedScale: true,
      caption:
        "26 × 14 split into two strips of the same width: 26 × 10 = 260 and 26 × 4 = 104. Nothing is lost by splitting — add the strips: 260 + 104 = 364.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 32, h: 10, label: "32 × 10", areaLabel: "320" },
        { preset: "rectangle", w: 32, h: 3, label: "32 × 3", areaLabel: "96" },
      ],
      sharedScale: true,
      caption:
        "32 × 13 as two strips: 32 × 10 = 320 and 32 × 3 = 96. Total: 320 + 96 = 416.",
    } satisfies VisualSpec,
  },
};

export const G5U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 15 x 12 by splitting 12 into 10 + 2. Show both partial products.",
    answer: "180", accept: ["180 (15 x 10 = 150; 15 x 2 = 30)"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 15, h: 10, label: "15 × 10", areaLabel: "?" },
        { preset: "rectangle", w: 15, h: 2, label: "15 × 2", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "15 × 12 split the way the question directs: a strip of 15 × 10 and a strip of 15 × 2. Find each strip's area, then add the two partial products.",
    },
    hints: [
      "Which factor should you split, and into what?",
      "Draw two strips: 15 x 10 and 15 x 2.",
      "15 x 10 = 150 and 15 x 2 = 30; now add the two parts.",
    ],
    wrongFeedback:
      "Split the 12, not the 15. Two smaller multiplications: 15 x 10 and 15 x 2. Then add the two partial products.",
  },
  {
    n: 2, type: "short",
    question: "Compute 23 x 11 by splitting 11.",
    answer: "253", accept: ["253 (23 x 10 = 230; 23 x 1 = 23)"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 23, h: 10, label: "23 × 10", areaLabel: "?" },
        { preset: "rectangle", w: 23, h: 1, label: "23 × 1", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "11 split as 10 + 1: one tall strip and one thin strip. The thin strip's small partial product is expected — add both.",
    },
    hints: [
      "Write 11 as a sum of two parts.",
      "The parts are 10 and 1 - multiply 23 by each.",
      "23 x 10 = 230 and 23 x 1 = 23; add them.",
    ],
    wrongFeedback:
      "11 = 10 + 1. Multiply 23 by 10, then by 1, and add. The second partial product is small - that is expected.",
  },
  {
    n: 3, type: "mc",
    question: "18 x 21 = ?",
    choices: ["189", "288", "378", "396"], answer: "378",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 18, h: 20, label: "18 × 20", areaLabel: "?" },
        { preset: "rectangle", w: 18, h: 1, label: "18 × 1", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "18 × 21 split as 20 + 1. Find both strip areas, add them, and match the total to a choice.",
    },
    hints: [
      "Split 21 and multiply 18 by each part.",
      "18 x 20 = 360; 18 x 1 = 18.",
      "360 + 18 is one of the options - find it.",
    ],
    wrongFeedback:
      "Split 21 into 20 + 1: 18 x 20 = 360 and 18 x 1 = 18. Add them. The first option comes from multiplying only the tens parts and the ones parts (10 x 20 + ...). Rebuild all the parts.",
  },
  {
    n: 4, type: "short",
    question: "For 34 x 12, write the four partial products from the area model, then the total.",
    answer: "300, 60, 40, 8; total 408", accept: ["408"],
    hints: [
      "Draw the rectangle and split both sides.",
      "Sides: 30 + 4 and 10 + 2 - pair each part of one side with each part of the other.",
      "The four sections are 300, 60, 40 and 8; add all four.",
    ],
    wrongFeedback:
      "Split BOTH factors: 34 -> 30 + 4 and 12 -> 10 + 2. Pair every part of one factor with every part of the other - that makes four sections.",
  },
  {
    n: 5, type: "short",
    question: "A hall has 24 rows of 16 chairs. How many chairs are there in total?",
    answer: "384 chairs", accept: ["384"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 24, h: 10, label: "24 × 10", areaLabel: "?" },
        { preset: "rectangle", w: 24, h: 6, label: "24 × 6", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "24 rows of 16 chairs, with the 16 split as 10 + 6. The hall is the two strips together — find each strip's chairs and add.",
    },
    hints: [
      "What multiplication does \"24 rows of 16\" describe?",
      "Split 16 into 10 + 6 and work with 24 twice.",
      "24 x 10 = 240 and 24 x 6 = 144; add the parts.",
    ],
    wrongFeedback:
      "Rows of chairs are groups: 24 groups of 16. Split the 16 into 10 + 6 and multiply the 24 twice.",
  },
  {
    n: 6, type: "short",
    question: "Compute 45 x 20. Use the x 2 then x 10 shortcut and say each step.",
    answer: "900", accept: ["900 (45 x 2 = 90; 90 x 10 = 900)"],
    hints: [
      "What two easy steps make x 20?",
      "x 20 is x 2 and then x 10. Start with 45 x 2.",
      "45 x 2 = 90, and 90 x 10 shifts every digit one place.",
    ],
    wrongFeedback:
      "20 is 2 x 10. First double 45, then multiply that answer by 10. Watch the place value: the final answer has two zeros because 20 does the shifting.",
  },
  {
    n: 7, type: "short",
    question: "Compute 37 x 15 by splitting 15.",
    answer: "555", accept: ["555 (37 x 10 = 370; 37 x 5 = 185)"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 37, h: 10, label: "37 × 10", areaLabel: "?" },
        { preset: "rectangle", w: 37, h: 5, label: "37 × 5", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "37 × 15 split as 10 + 5. The second strip is exactly half the height of the first — its area must be half of the first strip's area, which is a check on your work.",
    },
    hints: [
      "Split 15 into 10 + 5.",
      "Find 37 x 10 first; the x 5 part is exactly half of it.",
      "370 + 185 - add carefully with regrouping.",
    ],
    wrongFeedback:
      "15 = 10 + 5. The x 5 partial is half of the x 10 partial - use that to check yourself: 370 and half of 370 is 185.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben computes 23 x 14 like this: \"20 x 14 = 280 and 3 x 10 = 30, so 23 x 14 = 310.\" Find Ben's mistake and give the correct product.",
    answer: "322", accept: ["Ben split 23 into 20 + 3, but then multiplied the 3 by only 10 instead of by the whole 14. The second partial product should be 3 x 14 = 42. Correct product: 280 + 42 = 322.", "Correct product 322"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 14, h: 20, label: "20 × 14", areaLabel: "?" },
        { preset: "rectangle", w: 14, h: 3, label: "3 × 14", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "23 split as 20 + 3, and BOTH strips keep the full width 14 — when one factor is split, the other stays whole in both multiplications. Ben's second strip was cut down to 10 wide; compare it with this one.",
    },
    hints: [
      "Ben split 23 correctly into 20 + 3. Look at his second multiplication - what did the 3 get multiplied by?",
      "The first partial used the whole 14; the second must too.",
      "3 x 14 = 42, so the total is 280 + 42.",
    ],
    wrongFeedback:
      "When you split ONE factor, the other factor stays whole in both multiplications. Check Ben's second partial: what should the 3 be multiplied by?",
  },
  {
    n: 9, type: "short",
    question: "A rectangular garden is 18 m long and 23 m wide. What is its area?",
    answer: "414 m2", accept: ["414 m²", "414 square metres", "414"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 18, h: 20, label: "18 × 20", areaLabel: "?" },
        { preset: "rectangle", w: 18, h: 3, label: "18 × 3", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "The garden's 18 m by 23 m, with the 23 m side split as 20 + 3. Find each strip's area in square metres and add.",
    },
    hints: [
      "Which two side lengths multiply to give the area?",
      "Split 23 into 20 + 3: 18 x 20 and 18 x 3.",
      "360 + 54 - and the unit is square metres.",
    ],
    wrongFeedback:
      "Area of a rectangle is length x width. Split the 23 into 20 + 3 and multiply 18 by each part.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Compute 56 x 18. Show the partial products you used.",
    answer: "1,008", accept: ["1008", "1,008 (56 x 10 = 560; 56 x 8 = 448)"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 56, h: 10, label: "56 × 10", areaLabel: "?" },
        { preset: "rectangle", w: 56, h: 8, label: "56 × 8", areaLabel: "?" },
      ],
      sharedScale: true,
      caption:
        "56 × 18 split as 10 + 8: two strips, both the full 56 wide. Both partial products must appear in your work before they are added.",
    },
    hints: [
      "Split 18 into 10 + 8.",
      "Multiply 56 by each part: 56 x 10, then 56 x 8 (8 x 56 = 8 x 50 + 8 x 6).",
      "560 + 448 - add with regrouping across the hundreds.",
    ],
    wrongFeedback:
      "Split the 18 into 10 + 8. Multiply 56 by each part separately, then add. Both partial products must appear in your work.",
  },
];
