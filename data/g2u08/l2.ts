// Lesson G2U08 L2 - transcribed from curriculum/content/G2U08-measuring-length.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U08L2_GOAL =
  "I can explain why the same length gives different counts in different units: the bigger the unit, the fewer copies I need.";

export const G2U08L2_VOCAB = [
  { term: "Compare", def: "to look at two measures and say how they are the same or different." },
  { term: "Bigger unit", def: "a unit that covers more length with each copy, so fewer copies are needed." },
  { term: "Smaller unit", def: "a unit that covers less length with each copy, so more copies are needed." },
];

export const G2U08L2_TEACHING = {
  workedExample:
    "We measure the same desk two ways. Step 1 - LONG PENCILS: the desk is 4 long pencils long. Step 2 - SHORT CRAYONS: the same desk is 8 short crayons long. Step 3 - COMPARE: the desk did not change. The unit changed. Each long pencil covers more length, so fewer pencils are needed. Each crayon covers less, so more are needed. Say it plainly: for the same length, a bigger unit gives a smaller count, and a smaller unit gives a bigger count.",
  selfExplanation: {
    prompt: "The desk is 4 pencils long and 8 crayons long. Why are the counts different?",
    choices: [
      "The desk grew longer",
      "The units are different sizes: each pencil covers more length than each crayon",
      "The counts are different because crayons are harder to lay down",
    ],
    answer: "The units are different sizes: each pencil covers more length than each crayon",
  },
  paired: "A shelf is 5 big books long. The same shelf is 10 little books long. Which book is the bigger unit? -> the big books (fewer copies needed)",
  faded:
    "\"A rope is 3 arm lengths long and 12 clips long. The ___ unit is bigger, because it needs fewer copies.\" -> arm length",
  visuals: {
    workedExample: { kind: "graph", xRange: [0, 0], yRange: [0, 10], bars: [{ label: "long pencils", value: 4 }, { label: "short crayons", value: 8 }], caption: "The same desk, counted in two units: 4 long pencils, but 8 short crayons. The bigger unit covers more length, so fewer copies are needed." } satisfies VisualSpec,
    paired: { kind: "graph", xRange: [0, 0], yRange: [0, 12], bars: [{ label: "big books", value: 5 }, { label: "little books", value: 10 }], caption: "The same shelf: 5 big books or 10 little books. The big books are the bigger unit — fewer are needed." } satisfies VisualSpec,
  },
};

export const G2U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The same book measures 6 big clips or 12 little clips. Which unit is longer?",
    answer: "The big clips", accept: ["big clips"],
    hints: [
      "Both counts measure one book. What does a smaller count tell you?",
      "Fewer copies means each copy covers more length.",
      "Compare 6 and 12: the unit with 6 copies is the longer unit.",
    ],
    wrongFeedback:
      "For one length, the unit with the smaller count is the bigger unit. 6 is fewer than 12.",
  },
  {
    n: 2, type: "short",
    question: "A rope is 10 cubes long. The same rope is 5 hand spans long. Which unit needs more copies to cover the rope?",
    answer: "The cubes", accept: ["cubes"],
    hints: [
      "Which count is bigger, and what does a big count mean?",
      "A big count means each copy is small, so many are needed.",
      "The unit with count 10 is the one needing more copies.",
    ],
    wrongFeedback:
      "More copies are needed for the smaller unit. The rope takes 10 cubes but only 5 spans.",
  },
  {
    n: 3, type: "mc",
    question: "For the same length, the bigger the unit, the ___ copies you need.",
    choices: ["more", "fewer", "same number of", "zero"], answer: "fewer",
    hints: [
      "Think of the desk: 4 long pencils or 8 short crayons.",
      "The bigger unit (pencil) finished the job with fewer copies.",
      "Pick the word that matches the pencil count.",
    ],
    wrongFeedback:
      "Each big copy covers more length, so the copies run out sooner: fewer are needed.",
  },
  {
    n: 4, type: "short",
    question: "A mat is 4 shoe lengths long. The same mat is 12 cube lengths long. Which is longer: 1 shoe length or 1 cube length?",
    answer: "1 shoe length", accept: ["shoe length", "a shoe length"],
    hints: [
      "Which measure used fewer copies?",
      "4 copies against 12 copies for the same mat.",
      "The unit with only 4 copies has the longer single copy.",
    ],
    wrongFeedback:
      "Only 4 shoe lengths cover the mat, but 12 cubes do. Fewer copies means each copy is longer.",
  },
  {
    n: 5, type: "short",
    question: "Nia measures her scarf: 3 ribbon strips long. Sam measures the same scarf: 9 clips long. Did the scarf change length? Tell why or why not.",
    answer: "No. The scarf stayed the same; the units differ. Clips are smaller than ribbon strips, so more clips are needed.", accept: ["No - same scarf, smaller unit (clips) needs more copies", "No", "No - the units are different sizes"],
    hints: [
      "Did anyone stretch or cut the scarf between the two measures?",
      "Same scarf; the counts differ because the units differ in size.",
      "Say: the length stayed the same; the smaller unit needs more copies.",
    ],
    wrongFeedback:
      "One scarf, two units. Compare the units, not the scarf: the bigger count belongs to the smaller unit.",
  },
  {
    n: 6, type: "short",
    question: "A shelf is 8 little blocks long. The same shelf is 4 big blocks long. Which block is the smaller unit?",
    answer: "The little blocks", accept: ["little blocks"],
    hints: [
      "Which block needed more copies for the same shelf?",
      "More copies means a smaller unit.",
      "Compare 8 and 4; the block with 8 copies is the smaller unit.",
    ],
    wrongFeedback:
      "The smaller unit needs more copies for the same length: 8 copies against 4.",
  },
  {
    n: 7, type: "mc",
    question: "Ana's pencil is 5 pens long and 10 cubes long. Which is true?",
    choices: ["Pens are smaller than cubes", "Cubes are smaller than pens", "Pens and cubes are the same size", "The pencil changed length"], answer: "Cubes are smaller than pens",
    hints: [
      "Which unit has the bigger count, 5 or 10?",
      "The bigger count belongs to the smaller unit.",
      "Cubes have count 10 - judge their size from that.",
    ],
    wrongFeedback:
      "10 cubes are needed but only 5 pens. The unit needing more copies is the smaller one: the cube.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar measures a book: 4 big clips long. Then he measures it: 8 little clips long. Omar says, \"The book got longer the second time.\" Why is Omar wrong?",
    choices: ["The book did not change — little clips are smaller, so more of them are needed to cover the same book", "Omar is right — 8 is more than 4", "The book grew because he measured it twice"], answer: "The book did not change — little clips are smaller, so more of them are needed to cover the same book",
    visual: { kind: "graph", xRange: [0, 0], yRange: [0, 10], bars: [{ label: "big clips", value: 4 }, { label: "little clips", value: 8 }], caption: "Omar's book did not grow. Big clips: 4. Little clips: 8. Smaller units are needed in greater numbers to cover the same book." },
    hints: [
      "What is different in the second measure: the book or the clips?",
      "The book is the same book. Only the unit got smaller.",
      "Smaller units always give bigger counts for the same length.",
    ],
    wrongFeedback:
      "Ask what changed between the two measures: the book, or the unit? Only the unit changed size.",
  },
  {
    n: 9, type: "short",
    question: "Mia walks a garden row in 6 of her steps. Her little brother walks the same row in 12 of his steps. Why are the counts different?",
    answer: "Mia's steps are longer", accept: ["Mia's steps are longer. The bigger unit (her step) needs fewer copies to cover the same row."],
    hints: [
      "Both walked the same row. Who took fewer steps?",
      "Fewer steps over the same row means longer steps.",
      "Name whose steps are longer, using the counts 6 and 12.",
    ],
    wrongFeedback:
      "The row is one length for both walkers. The walker with fewer steps has the longer step.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A table is 10 cubes long and 5 spans long. (a) Which unit is bigger? (b) A chair is 8 cubes long. Is the chair longer than the table?",
    answer: "(a) The span. (b) No. Both are measured in cubes: 8 < 10, so the chair is shorter than the table.", accept: ["The span; No", "(a) span (b) no", "Span; no, the chair is shorter", "The span is bigger; no", "Span. No."],
    visual: { kind: "graph", xRange: [0, 0], yRange: [0, 12], bars: [{ label: "cubes", value: 10 }, { label: "spans", value: 5 }], caption: "The same table: 10 cubes or 5 spans. The span is the bigger unit. (The chair's 8 cubes are fewer than the table's 10 cubes — same unit, so the chair is shorter.)" },
    hints: [
      "(a) Which count is smaller? (b) Are the table and chair measured in the same unit?",
      "(a) 5 copies: the bigger unit. (b) Both in cubes: compare 10 and 8.",
      "(a) The unit with 5 copies is bigger. (b) The bigger cube count names the longer object.",
    ],
    wrongFeedback:
      "(a) Fewer copies (5) means the bigger unit. (b) Lengths can only be compared in the same unit - here both are in cubes.",
  },
];
