// Lesson G3U05 L7 - created in the Stage D split of L1 (2026-11-04):
// partitioning the dividend gets its own lesson. Worked example is the
// maths-teacher panel's copy-ready addition (panel/panel-maths-teacher.md,
// U05 L1); symbols normalised to this unit's multiplication / division
// signs. See panel/stage-d-g3u05-split.md for the item mapping.
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L7_GOAL =
  "I can divide by partitioning the dividend: split the number being divided into easy parts, divide each part, then add the small answers.";

export const G3U05L7_VOCAB = [
  { term: "Partition the dividend", def: "split the number being divided into easy parts: 84 ÷ 4 is 80 ÷ 4 and 4 ÷ 4." },
];

export const G3U05L7_TEACHING = {
  workedExample:
    "84 ÷ 4. 84 is too big to share in one step, so split it into parts that 4 divides easily. Step 1 (split): 84 = 80 + 4. Step 2 (divide each part): 80 ÷ 4 = 20 and 4 ÷ 4 = 1. Step 3 (add the small answers): 20 + 1 = 21. So 84 ÷ 4 = 21. Check: 4 × 21 = 84.",
  selfExplanation: {
    prompt: "Why does splitting 84 into 80 + 4 work for 84 ÷ 4?",
    choices: [
      "Both parts divide by 4 exactly, and the two parts together make the whole 84",
      "80 and 4 are the two digits of 84, so digits can always be divided on their own",
    ],
    answer: "Both parts divide by 4 exactly, and the two parts together make the whole 84",
  },
  paired: "84 ÷ 6 -> 84 = 60 + 24; 60 ÷ 6 = 10; 24 ÷ 6 = 4; 10 + 4 = 14",
  faded:
    "\"76 ÷ 4: split 76 into 40 + ___; 40 ÷ 4 = 10; the other part ÷ 4 = 9; total = ___.\" -> 36; 19",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 21, cols: 4, splitRow: 20, caption: "84 counters in rows of 4, split at the gold line into 80 + 4: 20 full rows and 1 more row. 80 ÷ 4 = 20 and 4 ÷ 4 = 1, so 84 ÷ 4 = 21." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 14, cols: 6, splitRow: 10, caption: "84 = 60 + 24: 10 rows of 6 above the line, 4 rows of 6 below it. 10 + 4 = 14." } satisfies VisualSpec,
  },
};

export const G3U05L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Partition the dividend: 96 ÷ 4 = ___",
    answer: "24",
    visual: { kind: "array", layout: "grid", rows: 24, cols: 4, splitRow: 20, caption: "Split 96 into 80 + 16: 20 rows of 4 and 4 more rows of 4." },
    hints: [
      "Can you split 96 into two parts that both divide by 4?",
      "Try 80 + 16: 80 ÷ 4 = 20 and 16 ÷ 4 = 4.",
      "Add the two small quotients: 20 + 4.",
    ],
    wrongFeedback:
      "Split 96 into 80 + 16. Both parts divide by 4: 20 and 4.",
  },
  {
    n: 2, type: "short",
    question: "Partition the dividend: 72 ÷ 4 = ___",
    answer: "18",
    hints: [
      "Can you split 72 into two parts that both divide by 4?",
      "Try 40 + 32: 40 ÷ 4 = 10 and 32 ÷ 4 = 8.",
      "Add the two small quotients: 10 + 8.",
    ],
    wrongFeedback:
      "Split 72 into 40 + 32. Both parts divide by 4: 10 and 8.",
  },
  {
    n: 3, type: "mc",
    question: "Partition to divide. 84 ÷ 6 = ___",
    choices: ["12", "13", "14", "16"], answer: "14",
    hints: [
      "Split 84 into a big part divisible by 6 and a small part divisible by 6.",
      "60 + 24 works: 60 ÷ 6 = 10 and 24 ÷ 6 = 4.",
      "Add the parts: 10 + 4.",
    ],
    wrongFeedback:
      "Split 84 into 60 + 24: 60 ÷ 6 = 10 and 24 ÷ 6 = 4. 10 + 4 = 14.",
  },
  {
    n: 4, type: "short",
    question: "Partition the dividend: 90 ÷ 6 = ___",
    answer: "15",
    hints: [
      "Split 90 into a big part divisible by 6 and a small part divisible by 6.",
      "60 + 30 works: 60 ÷ 6 = 10 and 30 ÷ 6 = 5.",
      "Add the parts: 10 + 5.",
    ],
    wrongFeedback:
      "Split 90 into 60 + 30: 60 ÷ 6 = 10 and 30 ÷ 6 = 5. 10 + 5 = 15.",
  },
  {
    n: 5, type: "short",
    question: "68 stickers are shared equally by 4 friends. How many stickers does each friend get?",
    answer: "17 stickers", accept: ["17"],
    hints: [
      "Sharing equally - divide. Split 68 into parts that divide by 4.",
      "40 + 28 works: 40 ÷ 4 = 10 and 28 ÷ 4 = 7.",
      "Add the parts: 10 + 7.",
    ],
    wrongFeedback:
      "Partition 68 into 40 + 28: 40 ÷ 4 = 10 and 28 ÷ 4 = 7. 10 + 7 = 17.",
  },
  {
    n: 6, type: "short",
    question: "Partition the dividend: 75 ÷ 5 = ___",
    answer: "15",
    hints: [
      "Split 75 into two parts that divide by 5. Both parts should end in 0 or 5.",
      "50 + 25 works: 50 ÷ 5 = 10 and 25 ÷ 5 = 5.",
      "Add the parts: 10 + 5.",
    ],
    wrongFeedback:
      "Partition 75 into 50 + 25: 50 ÷ 5 = 10 and 25 ÷ 5 = 5. 10 + 5 = 15.",
  },
  {
    n: 7, type: "short",
    question: "95 counters are packed into groups of 5. How many groups are there?",
    answer: "19 groups", accept: ["19"],
    hints: [
      "Split 95 into two parts that divide by 5. Both parts should end in 0 or 5.",
      "50 + 45 works: 50 ÷ 5 = 10 and 45 ÷ 5 = 9.",
      "Add the parts: 10 + 9.",
    ],
    wrongFeedback:
      "Partition 95 into 50 + 45: 50 ÷ 5 = 10 and 45 ÷ 5 = 9. 10 + 9 = 19.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Theo computes 72 ÷ 3 by partitioning: \"60 ÷ 3 = 20 and 12 ÷ 3 = 4, so 72 ÷ 3 = 204.\" Find Theo's mistake and give the correct quotient.",
    answer: "24", accept: ["Theo glued his two part-quotients together (20 and 4 became \"204\") instead of ADDING them: 20 + 4 = 24. Correct quotient: 24"],
    visual: { kind: "array", layout: "grid", rows: 24, cols: 3, splitRow: 20, caption: "72 = 60 + 12: 20 rows of 3 and 4 rows of 3. The small answers ADD — 20 + 4 = 24. Theo glued them into 204." },
    hints: [
      "Theo's two part-answers are 20 and 4. What should he DO with the two parts?",
      "Partitioning ends by combining the parts - how are parts combined in this unit's strategies?",
      "Add his parts: 20 + 4.",
    ],
    wrongFeedback:
      "The part-quotients must be ADDED, not glued: 20 + 4. A glued answer like 204 is far bigger than the number you started with - a size check catches it.",
  },
  {
    n: 9, type: "short",
    question: "Partition the dividend: 96 ÷ 6 = ___",
    answer: "16",
    hints: [
      "Split 96 into a big part divisible by 6 and a small part divisible by 6.",
      "60 + 36 works: 60 ÷ 6 = 10 and 36 ÷ 6 = 6.",
      "Add the parts: 10 + 6.",
    ],
    wrongFeedback:
      "Split 96 into 60 + 36: 60 ÷ 6 = 10 and 36 ÷ 6 = 6. 10 + 6 = 16.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use any strategy: 8 × 12 = ___ and 72 ÷ 6 = ___",
    answer: "96; 12", accept: ["96 and 12", "96, 12"],
    hints: [
      "For 8 × 12, break 12 into 10 + 2. For 72 ÷ 6, split 72 into 60 + 12.",
      "Parts: 80 and 16 for the first; 10 and 2 for the second.",
      "Combine each pair of parts to finish.",
    ],
    wrongFeedback:
      "Both halves must be right. 8 × 12: 8 × 10 + 8 × 2 = 80 + 16. 72 ÷ 6: partition 60 + 12 -> 10 + 2.",
  },
];
