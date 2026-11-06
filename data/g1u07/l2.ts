// Lesson G1U07 L2 - transcribed from curriculum/content/G1U07-missing-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U07L2_GOAL =
  "I can find the missing start in a subtraction sentence.";

export const G1U07L2_VOCAB = [
  { term: "Start", def: "the whole number we begin with, before anything is taken away." },
  { term: "Take away", def: "the part that is removed in a subtraction." },
  { term: "Left", def: "the part that stays after the take away." },
];

const G1U07L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "grid",
    rowCounts: [
      5,
      3,
    ],
    crossedRows: 1,
    caption: "The crossed row is the 3 that were taken away; 5 are left. The start was 5 + 3 = 8, so • − 3 = 5 starts at 8.",
  },
  paired: {
    kind: "array",
    layout: "grid",
    rowCounts: [
      6,
      2,
    ],
    crossedRows: 1,
    caption: "6 left, 2 taken away (crossed). The start was 6 + 2 = 8.",
  },
};

export const G1U07L2_TEACHING = {
  workedExample:
    "Find • in • − 3 = 5. The start is the whole. It was split into the part taken away (3) and the part left (5). Add the parts back: 5 + 3 = 8. The start is 8. Check: 8 − 3 = 5 - taking 3 from 8 leaves 5, just like the sentence says.",
  selfExplanation: {
    prompt: "How does adding help us here?",
    choices: [
      "Adding puts back what was taken",
      "Adding makes every number bigger, so it cannot find a start",
      "Adding is easier than taking away",
    ],
    answer: "Adding puts back what was taken",
  },
  paired: "Find • in • − 2 = 6 -> 8 (add back: 6 + 2 = 8; check: 8 − 2 = 6)",
  faded:
    "\"• − 4 = 3. Add the parts back: 3 + 4 = ___. That number is the start.\" -> 7",
  visuals: G1U07L2_VISUALS,
};

export const G1U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find •: • − 2 = 4.",
    answer: "6",
    hints: [
      "The left part is 4 and the taken part is 2. The start holds both parts.",
      "Add the parts back: 4 + 2.",
      "4 + 2 = 6, and 6 − 2 = 4.",
    ],
    wrongFeedback: "The start is bigger than both parts. Add the parts back: 4 + 2 = 6.",
  },
  {
    n: 2, type: "short",
    question: "Find •: • − 5 = 3.",
    answer: "8",
    hints: [
      "Which two numbers do you know? The left part and the taken part.",
      "Put them together: 3 + 5.",
      "3 + 5 = 8, and 8 − 5 = 3.",
    ],
    wrongFeedback: "The start must be bigger than the part left. Add 3 and 5.",
  },
  {
    n: 3, type: "mc",
    question: "Find •: • − 3 = 7.",
    choices: ["4", "10", "7"], answer: "10",
    hints: [
      "Can the start be smaller than the 7 that is left?",
      "Add the parts back: 7 + 3.",
      "7 + 3 = 10, and 10 − 3 = 7.",
    ],
    wrongFeedback: "A came from taking away again. The start is the whole - add the parts back.",
  },
  {
    n: 4, type: "short",
    question: "Some birds sat on a fence. 4 flew away. Now 6 birds are left: • − 4 = 6. How many birds at the start?",
    answer: "10",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [
        6,
        4,
      ],
      crossedRows: 1,
      caption: "6 birds are still on the fence and 4 flew away (crossed). The birds started at 6 + 4 = 10.",
    },
    hints: [
      "The left part is 6 birds. The flown part is 4 birds. The start holds both.",
      "Add them: 6 + 4.",
      "6 + 4 = 10 birds at the start.",
    ],
    wrongFeedback: "All the birds were there at the start. Add the two parts: 6 + 4 = 10.",
  },
  {
    n: 5, type: "short",
    question: "Find •: • − 6 = 5.",
    answer: "11",
    hints: [
      "Add the parts back: the left 5 and the taken 6.",
      "Count on from 6: 7, 8, 9, 10, 11 - or add 5 + 6.",
      "5 + 6 = 11, and 11 − 6 = 5.",
    ],
    wrongFeedback: "The start is more than 6 - it held 6 taken away and 5 more.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay solves • − 4 = 7. He says the start is 3, because 7 − 4 = 3. What is the start really?",
    answer: "11",
    accept: ["Jay subtracted. The start is the whole, so we add the parts back: 7 + 4 = 11. Check: 11 − 4 = 7."],
    hints: [
      "Try Jay's start: can we take 4 away from 3?",
      "The start must be bigger than the 7 left over. Add the left part and the taken part: 7 + 4.",
      "7 + 4 = 11, and 11 − 4 = 7.",
    ],
    wrongFeedback: "Jay took away a second time. To find the start, put the parts back together.",
  },
  {
    n: 7, type: "short",
    question: "Find •: • − 3 = 9.",
    answer: "12",
    hints: [
      "The parts are 9 left and 3 taken. The start is both parts together.",
      "Add: 9 + 3.",
      "9 + 3 = 12, and 12 − 3 = 9.",
    ],
    wrongFeedback: "Add the parts back: the start held all 12.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find •: • − 5 = 8.",
    answer: "13",
    hints: [
      "The left part is 8. The taken part is 5. The start is the whole.",
      "Add the parts back: 8 + 5.",
      "8 + 5 = 13, and 13 − 5 = 8.",
    ],
    wrongFeedback: "If your start is less than 8, it cannot be right - the start held the 8 that are left, and 5 more.",
  },
];
