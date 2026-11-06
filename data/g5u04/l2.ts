// Lesson G5U04 L2 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U04L2_GOAL =
  "I can multiply a 3-digit number by a 2-digit number using the standard algorithm - and I can explain what each row of the algorithm means in partial products.";

export const G5U04L2_VOCAB = [
  { term: "Standard algorithm", def: "the conventional written procedure: multiply by the ones digit, then by the tens digit (shifted), then add the rows." },
  { term: "Partial product", def: "one row of the algorithm: the first factor multiplied by one digit of the second factor, at its true place value." },
  { term: "Regroup", def: "carrying a digit to the next place when a step's product is 10 or more (e.g. 7 x 8 = 56: write 6, regroup 5)." },
  { term: "Placeholder zero", def: "the 0 written at the right of the second row, because that row is really multiplying by tens, not ones." },
];

export const G5U04L2_TEACHING = {
  workedExample:
    "Compute 246 x 37 with the standard algorithm. Step 1: Split 37 into 7 and 30 - the same split as L1. The algorithm just writes the two partial products in rows instead of in a rectangle. Step 2: Row 1 - multiply by the ones digit: 246 x 7 = 1,722. Step 3: Row 2 - multiply by the tens digit. This is really 246 x 30, so write a placeholder 0 first, then 246 x 3 = 738 in front of it: the row reads 7,380. Step 4: Add the rows: 1,722 + 7,380 = 9,102. Say it plainly: the placeholder zero is not decoration. Row 2 is worth ten times what it would be without it, because the 3 in 37 is 3 tens. Check by estimate: 250 x 40 = 10,000, and 9,102 is sensibly close.",
  selfExplanation: {
    prompt: "Why does row 2 of the algorithm end in 0?",
    choices: [
      "Because that row multiplies by the tens digit - its true value is x 30, not x 3",
      "Because every second row must end in 0 by the rules",
      "Because row 2 multiplies by the ones digit of the second number",
    ],
    answer: "Because that row multiplies by the tens digit - its true value is x 30, not x 3",
  },
  paired: "Compute 183 x 25 with the algorithm. -> Row 1: 183 x 5 = 915; Row 2: 183 x 20 = 3,660; total 4,575.",
  faded:
    "\"324 x 16: Row 1 is 324 x 6 = 1,944. Row 2 is 324 x 10 = ___. Total = ___\" -> 3,240; 5,184",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "mul", top: "246", bottom: "37", result: "9102" },
      caption:
        "246 × 37 in the algorithm — the area model's two strips written as rows. Row 1: 246 × 7 = 1,722. Row 2: 246 × 30 = 7,380 — the placeholder zero is there because the 3 in 37 is 3 tens. Add the rows: 9,102, sensibly close to the estimate 250 × 40 = 10,000.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "mul", top: "183", bottom: "25", result: "4575" },
      caption:
        "183 × 25: row 1 is 183 × 5 = 915; row 2 is 183 × 20 = 3,660, placeholder zero first. Total: 4,575.",
    } satisfies VisualSpec,
  },
};

export const G5U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 128 x 24 with the standard algorithm. Write both rows.",
    answer: "3,072", accept: ["3072", "3,072 (rows 512 and 2,560)"],
    hints: [
      "Which digit of 24 do you multiply by first?",
      "Row 1: 128 x 4. Row 2 starts with a placeholder 0, then 128 x 2.",
      "Rows are 512 and 2,560 - add them in columns.",
    ],
    wrongFeedback:
      "Two rows: first 128 x 4, then 128 x 20 - the second row needs its placeholder zero before you multiply by 2. Add the rows at the end.",
  },
  {
    n: 2, type: "short",
    question: "Compute 315 x 12 with the standard algorithm.",
    answer: "3,780", accept: ["3780", "3,780 (rows 630 and 3,150)"],
    hints: [
      "Write the two rows before you calculate.",
      "Row 1: 315 x 2 = 630. Row 2: placeholder 0, then 315 x 1.",
      "Row 2 is 3,150; add the rows.",
    ],
    wrongFeedback:
      "Row 1 is 315 x 2. Row 2 is 315 x 10 - write the placeholder 0, then multiply by 1. The total should be a bit more than 300 x 12 = 3,600.",
  },
  {
    n: 3, type: "mc",
    question: "207 x 36 = ?",
    choices: ["7,242", "7,452", "7,542", "1,242"], answer: "7,452",
    hints: [
      "Compute row 1 and row 2 separately.",
      "Row 1 is 1,242 - it is one of the options, but only a row. Row 2: 207 x 3 with a placeholder 0.",
      "1,242 + 6,210 - match it to an option.",
    ],
    wrongFeedback:
      "Row 1: 207 x 6 = 1,242 - that is the last option, and it is only the first row. Row 2: 207 x 30 = 6,210. Now add the two rows.",
  },
  {
    n: 4, type: "short",
    question: "Compute 149 x 21 with the standard algorithm.",
    answer: "3,129", accept: ["3129", "3,129 (rows 149 and 2,980)"],
    hints: [
      "The second factor is 21: which two rows does that make?",
      "Row 1: 149 x 1. Row 2: 149 x 2 in the tens row.",
      "Rows are 149 and 2,980; add them.",
    ],
    wrongFeedback:
      "Careful: the second factor is 21, so row 2 is 149 x 20. Multiply 149 x 2 = 298 and place it in the tens row - worth 2,980.",
  },
  {
    n: 5, type: "short",
    question: "A theatre has 36 rows with 124 seats in each row. How many seats does the theatre have?",
    answer: "4,464 seats", accept: ["4,464", "4464 seats"],
    hints: [
      "What multiplication does \"36 rows of 124\" describe?",
      "Compute 124 x 36 in two rows: x 6, then x 30.",
      "Rows 744 and 3,720; add them.",
    ],
    wrongFeedback:
      "36 rows of 124 is 124 x 36. Row 1: 124 x 6. Row 2: 124 x 30, placeholder zero first.",
  },
  {
    n: 6, type: "short",
    question: "Compute 562 x 18 with the standard algorithm.",
    answer: "10,116", accept: ["10116", "10,116 (rows 4,496 and 5,620)"],
    hints: [
      "Do row 1 slowly: 562 x 8, one digit at a time, regrouping.",
      "8 x 2 = 16 (write 6, carry 1); 8 x 6 = 48 + 1 = 49 (write 9, carry 4); 8 x 5 = 40 + 4.",
      "Row 1 is 4,496; row 2 is 5,620; add.",
    ],
    wrongFeedback:
      "Row 1 has regrouping: 8 x 2 = 16, 8 x 6 = 48 + 1, 8 x 5 = 40 + 4. Write each regrouped digit small and add it in the NEXT step, not the same one.",
  },
  {
    n: 7, type: "short",
    question: "Compute 730 x 45 with the standard algorithm.",
    answer: "32,850", accept: ["32850", "32,850 (rows 3,650 and 29,200)"],
    hints: [
      "Keep the zeros: what are you really multiplying?",
      "Row 1: 730 x 5. Row 2: 730 x 40 - two shifts hide in this row.",
      "Rows are 3,650 and 29,200; add them.",
    ],
    wrongFeedback:
      "Both factors end in 0 - keep them attached. Row 2 is 730 x 40, not 730 x 4: the placeholder zero matters twice in this one.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 315 x 24, Ana writes row 1 as 1,260 (315 x 4) and row 2 as 630 (315 x 2), giving a total of 1,890. Find Ana's mistake and give the correct product.",
    answer: "7,560", accept: ["Row 2 must multiply by 20, not 2 - the 2 in 24 is 2 tens. Row 2 should be 315 x 20 = 6,300 (with the placeholder zero). Correct product: 1,260 + 6,300 = 7,560.", "Correct product 7,560"],
    hints: [
      "Ana's row 1 is right. Cover it and study row 2: what should 315 be multiplied by?",
      "The 2 in 24 stands for 20. Her 630 is 315 x 2.",
      "The row should be 315 x 20 = 6,300; now rebuild the total.",
    ],
    wrongFeedback:
      "Look at Ana's row 2. What is the 2 in 24 really worth? Her row is ten times too small - where is the missing placeholder zero?",
  },
  {
    n: 9, type: "short",
    question: "A warehouse packs 125 boxes with 48 cans in each box. How many cans are packed in total?",
    answer: "6,000 cans", accept: ["6,000", "6000 cans"],
    hints: [
      "Set up 125 x 48 in two rows.",
      "Row 1: 125 x 8. Row 2: 125 x 4 with a placeholder 0.",
      "Rows are 1,000 and 5,000; add them.",
    ],
    wrongFeedback:
      "125 x 48. Row 1: 125 x 8 = 1,000 exactly. Row 2: 125 x 40 = 5,000. Round thousands are a good sign here, not a mistake.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Compute 478 x 63 with the standard algorithm. Write both rows.",
    answer: "30,114", accept: ["30114", "30,114 (rows 1,434 and 28,680)"],
    hints: [
      "Rows are x 3 and x 60.",
      "Row 1 regroups twice - after each single-digit product, check whether you carried.",
      "Row 1 is 1,434 and row 2 is 28,680; add them in columns.",
    ],
    wrongFeedback:
      "Work row 1 digit by digit, regrouping as you go: 3 x 8, 3 x 7 + carried, 3 x 4 + carried. Then row 2 with the placeholder zero. Both rows must be written before you add.",
  },
];
