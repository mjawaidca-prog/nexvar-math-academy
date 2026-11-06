// Lesson G7U05 L3 - transcribed from curriculum/content/G7U05-L3-tables-of-values.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U05L3_GOAL =
  "I can build a table of values from a linear relation, spot the constant difference in the output column, and use the table to answer questions about the relation.";

export const G7U05L3_VOCAB = [
  { term: "Table of values", def: "a chart pairing each input with its output, computed from a relation." },
  { term: "Input", def: "the value you choose and substitute (often called x); it goes in the first row or column." },
  { term: "Output", def: "the value the relation produces (often called y); it goes in the second row or column." },
  { term: "Constant difference", def: "in a linear relation's table, the outputs grow by the same amount every time the input grows by 1. That amount is the number multiplying the input." },
];

export const G7U05L3_TEACHING = {
  workedExample:
    "Build a table for y = 2x + 3, for x = 0, 1, 2, 3, 4. Step 1: One row at a time, substitute: x = 0 -> y = 2(0) + 3 = 3. x = 1 -> 5. x = 2 -> 7. x = 3 -> 9. x = 4 -> 11. Step 2: Read the table back: inputs 0, 1, 2, 3, 4; outputs 3, 5, 7, 9, 11. Step 3: Check the constant difference: 5 - 3 = 2, 7 - 5 = 2, 9 - 7 = 2. The outputs climb by exactly 2 - the number multiplying x. If a row breaks the pattern, that row has an arithmetic error. The table checks itself. Say it plainly: a table turns one rule into many (input, output) pairs. Those pairs are exactly what we will plot as points in the next lesson.",
  selfExplanation: {
    prompt: "In the table for y = 2x + 3, the outputs grow by 2 each row because...",
    choices: [
      "Each step adds one more x, and each x is worth 2 in the relation",
      "The constant is 3, so outputs grow by 3",
      "Because each output is exactly 2 more than its input",
    ],
    answer: "Each step adds one more x, and each x is worth 2 in the relation",
  },
  paired: "Build the table for y = 3x + 1 at x = 1, 2, 3. -> 4, 7, 10 (constant difference 3)",
  faded:
    "\"y = 4x - 1: x = 2 gives 7; x = 3 gives ___\" -> 11",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "0", bottom: "3" }, { top: "1", bottom: "5" }, { top: "2", bottom: "7" }, { top: "3", bottom: "9" }, { top: "4", bottom: "11" }],
      caption:
      "The finished table for y = 2x + 3: inputs 0 to 4, outputs 3, 5, 7, 9, 11. Check the output column: every gap is exactly 2 — the number multiplying x. The table checks itself.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "1", bottom: "4" }, { top: "2", bottom: "7" }, { top: "3", bottom: "10" }],
      caption:
      "The table for y = 3x + 1 at x = 1, 2, 3: outputs 4, 7, 10, climbing by the constant difference 3.",
    } satisfies VisualSpec,
  },
};

export const G7U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Build the outputs for y = 4x + 1 at x = 1, 2, 3, 4.",
    answer: "5, 9, 13, 17", accept: ["5,9,13,17", "5 9 13 17"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "1", bottom: "?" }, { top: "2", bottom: "?" }, { top: "3", bottom: "?" }, { top: "4", bottom: "?" }],
      caption:
      "The table frame for y = 4x + 1: one ? per input. Substitute each x, multiply before adding 1 — and watch the outputs you write climb by 4.",
    },
    hints: [
      "What do you do to each x before adding 1?",
      "Substitute one at a time: 4(1) + 1, 4(2) + 1, ... and watch the outputs climb by 4.",
      "5, 9, 13, 17 - constant difference 4, as the relation promises.",
    ],
    wrongFeedback:
      "Substitute each x into y = 4x + 1: 4(1) + 1 = 5, 4(2) + 1 = 9, 4(3) + 1 = 13, 4(4) + 1 = 17. The outputs climb by 4, as promised.",
  },
  {
    n: 2, type: "short",
    question: "A table shows x: 0, 1, 2, 3 with y: 2, 5, 8, 11. What is y when x = 6?",
    answer: "20",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "0", bottom: "2" }, { top: "1", bottom: "5" }, { top: "2", bottom: "8" }, { top: "3", bottom: "11" }, { top: "6", bottom: "?" }],
      highlightCol: 4,
      caption:
      "The given table, with the x = 6 column added as ?. Read the constant difference off the given outputs first — it carries the table from x = 3 to the ? without guessing.",
    },
    hints: [
      "Find the constant difference in the y column first.",
      "The outputs grow by 3 from a start of 2, so the relation is y = 3x + 2.",
      "y = 3(6) + 2 = 20. (Extending the table three more rows - 14, 17, 20 - gives the same answer.)",
    ],
    wrongFeedback:
      "The outputs grow by 3 from a start of 2, so the relation is y = 3x + 2. At x = 6: 3(6) + 2 = 20.",
  },
  {
    n: 3, type: "mc",
    question: "Which table belongs to y = 5x - 2 (for x = 1, 2, 3)?",
    choices: ["y: 3, 8, 13", "y: 5, 10, 15", "y: 3, 7, 11", "y: -2, 3, 8"], answer: "y: 3, 8, 13",
    hints: [
      "Compute the first output: 5(1) - 2.",
      "x = 1 gives 3 - that rules out B. x = 2 gives 8 - that rules out C (7) and D (3 is D's x = 2 value, since D starts at x = 0).",
      "A: 3, 8, 13, with constant difference 5.",
    ],
    wrongFeedback:
      "Compute the first output: 5(1) - 2 = 3, which rules out B. At x = 2 the relation gives 8, so the matching table is 3, 8, 13.",
  },
  {
    n: 4, type: "short",
    question: "The relation d = 6h gives distances for h = 1, 2, 3 in a table: 6, 12, 18. The row for h = 5 is missing. What is it?",
    answer: "30",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours h", "Distance d"],
      columns: [{ top: "1", bottom: "6" }, { top: "2", bottom: "12" }, { top: "3", bottom: "18" }, { top: "5", bottom: "?" }],
      highlightCol: 3,
      caption:
      "The distance table for d = 6h, with the h = 5 row missing as ?. A relation jumps straight to any input — you do not need the h = 4 row first.",
    },
    hints: [
      "Do you need the missing h = 4 row first, or can the relation jump straight to h = 5?",
      "The relation works for any input: d = 6 x 5.",
      "d = 30.",
    ],
    wrongFeedback:
      "The relation works for any input - you don't need the missing rows first. d = 6 x 5 = 30.",
  },
  {
    n: 5, type: "short",
    question: "A tank holding 50 L is filling at 8 L per minute, so V = 50 + 8t. How much water is in the tank after 7 minutes?",
    answer: "106 L", accept: ["106", "106 litres"],
    hints: [
      "Which number in the relation is the starting amount, and which is the per-minute growth?",
      "Substitute t = 7: V = 50 + 8(7).",
      "V = 50 + 56 = 106 L.",
    ],
    wrongFeedback:
      "Substitute t = 7 into V = 50 + 8t: 50 + 8(7) = 50 + 56 = 106 L. The 50 is the starting amount, not part of the growth.",
  },
  {
    n: 6, type: "mc",
    question: "A table shows (x, y): (1, 4), (2, 6), (3, 8), (4, 10). Which relation produced this table?",
    choices: ["y = x + 3", "y = 2x + 2", "y = 4x", "y = 2x"], answer: "y = 2x + 2",
    hints: [
      "The output grows by 2 per step - which options multiply x by 2?",
      "B and D survive. Test (1, 4): B gives 2(1) + 2 = 4; D gives 2.",
      "B - and it checks at every row: 2(4) + 2 = 10.",
    ],
    wrongFeedback:
      "The outputs grow by 2 per step, so x is multiplied by 2 - options B and D survive. Test (1, 4): 2(1) + 2 = 4, so the relation is y = 2x + 2.",
  },
  {
    n: 7, type: "short",
    question: "A table for y = 3x + 2 shows x = 2 -> 8, x = 3 -> 11, x = 4 -> 14. Work backwards: what is y when x = 0?",
    answer: "2",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "0", bottom: "?" }, { top: "1", bottom: "?" }, { top: "2", bottom: "8" }, { top: "3", bottom: "11" }, { top: "4", bottom: "14" }],
      highlightCol: 0,
      caption:
      "The given rows of the y = 3x + 2 table, and two ? columns to their left. Work backwards: each step left undoes the constant difference, and the ? at x = 0 is the relation's constant itself.",
    },
    hints: [
      "Moving backwards through the table means undoing the constant difference. What is it here?",
      "Outputs fall by 3 per step backwards: x = 1 -> 5, x = 0 -> 2.",
      "y = 2 - exactly the constant in the relation, as it should be at x = 0.",
    ],
    wrongFeedback:
      "Work backwards by the constant difference, 3: x = 2 gives 8, x = 1 gives 5, x = 0 gives 2. The value at x = 0 is the relation's constant, 2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom builds a table for y = 2x + 5 and writes: x = 1 -> 7, x = 2 -> 9, x = 3 -> 12. He says, \"I added 2 each time, so it must be right.\" Find Tom's mistake and give the correct value at x = 3.",
    answer: "11",
    accept: ["The x = 3 value is wrong: it should be 11, not 12", "11 - Tom's x = 3 value should be 2(3) + 5 = 11, not 12"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Input x", "Output y"],
      columns: [{ top: "1", bottom: "7" }, { top: "2", bottom: "9" }, { top: "3", bottom: "12" }],
      caption:
      "Tom's table exactly as he wrote it: 7, 9, 12. Check the gaps between his outputs before trusting any of them — a linear relation's gaps cannot change size.",
    },
    hints: [
      "What self-check does a table of a linear relation give you for free?",
      "Look at Tom's differences: 9 - 7 = 2, but 12 - 9 = 3. A linear relation cannot do that - one row is wrong. Substitute x = 3 directly.",
      "2(3) + 5 = 11. Correct table: 7, 9, 11.",
    ],
    wrongFeedback:
      "A linear table checks itself: if one gap differs from the others, a row is wrong. Recompute that row from the relation.",
  },
  {
    n: 9, type: "short",
    question: "A candle is 20 cm tall and burns down 1 cm per hour, so h = 20 - t. Build or use the relation to find the candle's height after 6 hours.",
    answer: "14 cm", accept: ["14"],
    hints: [
      "The candle shrinks - should the height after 6 hours be more or less than 20 cm?",
      "Substitute t = 6: h = 20 - 6.",
      "h = 14 cm.",
    ],
    wrongFeedback:
      "Substitute t = 6 into h = 20 - t: 20 - 6 = 14 cm. The candle shrinks, so the height must be less than 20 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - build a full table and extend it",
    question: "Build the table of values for s = 9n - 4 for n = 1, 2, 3, 4, 5. Then use the relation to find s when n = 12.",
    answer: "5, 14, 23, 32, 41; 104",
    accept: ["5, 14, 23, 32, 41; 104", "5,14,23,32,41; 104", "Table: 5, 14, 23, 32, 41 and s = 104"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Input n", "Output s"],
      columns: [{ top: "1", bottom: "?" }, { top: "2", bottom: "?" }, { top: "3", bottom: "?" }, { top: "4", bottom: "?" }, { top: "12", bottom: "?" }],
      highlightCol: 4,
      caption:
      "The table frame for s = 9n − 4: the first ? is one substitution, and each next ? should climb by the constant difference 9. The last column jumps straight to n = 12 — substitute there instead of extending row by row.",
    },
    hints: [
      "Substitute n = 1 first; then let the constant difference carry you - what should it be?",
      "9(1) - 4 = 5; the difference is 9, giving 5, 14, 23, 32, 41.",
      "For n = 12 the table is too long to extend row by row, so substitute: 9(12) - 4 = 108 - 4 = 104.",
    ],
    wrongFeedback:
      "Substitute each n, or follow the constant difference - it must be 9 every row, since 9 is the number multiplying n. The table is 5, 14, 23, 32, 41. For n = 12, substituting gives 9(12) - 4 = 104.",
  },
];
