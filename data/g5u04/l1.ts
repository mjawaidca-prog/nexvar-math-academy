// Lesson G5U04 L1 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";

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
      "Because 14 is the same amount as 10 + 4, so 26 groups of 14 is the same as 26 groups of 10 plus 26 groups of 4",
      "Because 10 and 4 are easier numbers to say",
    ],
    answer: "Because 14 is the same amount as 10 + 4, so 26 groups of 14 is the same as 26 groups of 10 plus 26 groups of 4",
  },
  paired: "Compute 32 x 13 by splitting 13. -> 32 x 10 = 320; 32 x 3 = 96; 320 + 96 = 416.",
  faded:
    "\"21 x 15: 21 x 10 = 210; 21 x 5 = 105; total = ___\" -> 315",
};

export const G5U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 15 x 12 by splitting 12 into 10 + 2. Show both partial products.",
    answer: "180", accept: ["180 (15 x 10 = 150; 15 x 2 = 30)"],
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
    hints: [
      "Split 18 into 10 + 8.",
      "Multiply 56 by each part: 56 x 10, then 56 x 8 (8 x 56 = 8 x 50 + 8 x 6).",
      "560 + 448 - add with regrouping across the hundreds.",
    ],
    wrongFeedback:
      "Split the 18 into 10 + 8. Multiply 56 by each part separately, then add. Both partial products must appear in your work.",
  },
];
