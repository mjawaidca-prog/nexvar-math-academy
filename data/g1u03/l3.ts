// Lesson G1U03 L3 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U03L3_GOAL =
  "I can tell if two groups are equal, and I can show it with a balance.";

export const G1U03L3_VOCAB = [
  { term: "Equal", def: "the same number on both sides." },
  { term: "Not equal", def: "the numbers are not the same." },
  { term: "Balance", def: "a tool with two pans. It shows which side has more." },
  { term: "Level", def: "flat, not tipped. Level pans mean the two sides are equal." },
];

export const G1U03L3_TEACHING = {
  workedExample:
    "A balance has 4 cubes on the left pan and 4 cubes on the right pan. Step 1: Count each side: 4 and 4. Step 2: The numbers are the same, so the pans stay level. Step 3: The sides are equal.",
  selfExplanation: {
    prompt: "The pans are level. What does that tell you?",
    choices: [
      "Both sides are equal.",
      "Both sides are empty.",
      "The left side is heavier.",
    ],
    answer: "Both sides are equal.",
  },
  paired: "A balance has 6 cubes on each pan. Are the sides equal or not equal? -> Equal",
  faded:
    "\"5 cubes on the left, 5 cubes on the right. The pans are ___, so the sides are ___.\" -> level; equal",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ count: 4, tone: "a" }], label: "4 cubes" },
      right: { groups: [{ count: 4, tone: "a" }], label: "4 cubes" },
      caption: "4 cubes on the left pan and 4 cubes on the right. The numbers are the same, so the pans stay level: the sides are equal.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ count: 6, tone: "a" }], label: "6 cubes" },
      right: { groups: [{ count: 6, tone: "a" }], label: "6 cubes" },
      caption: "6 cubes on each pan. The pans stay level — the sides are equal.",
    } satisfies VisualSpec,
  },
};

export const G1U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A balance has 5 cubes on each pan. Are the sides equal or not equal?",
    answer: "Equal", accept: ["equal"],
    visual: {
      kind: "balance",
      left: { groups: [{ count: 5, tone: "a" }], label: "5 cubes" },
      right: { groups: [{ count: 5, tone: "a" }], label: "5 cubes" },
      caption: "5 cubes on each pan: the sides are equal.",
    } satisfies VisualSpec,
    hints: [
      "What numbers sit on the two pans?",
      "Equal means the same number on both sides. Both pans here hold the same number, 5.",
      "Same number on both sides -> the sides are ___.",
    ],
    wrongFeedback:
      "Both pans hold 5. Same number on both sides means equal, and the pans stay level.",
  },
  {
    n: 2, type: "mc",
    question: "A balance has 4 cubes on the left and 7 cubes on the right. Which side goes down?",
    choices: ["The left side", "The right side", "Neither side"], answer: "The right side",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 4, tone: "a" }], label: "4 cubes" },
      right: { groups: [{ count: 7, tone: "a" }], label: "7 cubes" },
      tilt: "rightDown",
      caption: "The right pan holds more cubes, so the right side goes down.",
    } satisfies VisualSpec,
    hints: [
      "Which pan holds more cubes?",
      "The pan with more cubes is heavier, and the heavier pan sinks. 7 is more than 4.",
      "The side with 7 cubes goes ___.",
    ],
    wrongFeedback:
      "The side with more cubes goes down. 7 is more than 4, so the right side goes down.",
  },
  {
    n: 3, type: "short",
    question: "Group A has 8 counters. Group B has 8 counters. Are the groups equal or not equal?",
    answer: "Equal", accept: ["equal"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 8 }] }, { dots: [{ tone: "b", count: 8 }] }],
      caption: "Group A has 8 counters and Group B has 8 counters. The groups are equal.",
    } satisfies VisualSpec,
    hints: [
      "How many counters are in each group?",
      "Compare the two numbers: 8 and 8. Same or different?",
      "The numbers are the same, so the groups are ___.",
    ],
    wrongFeedback:
      "8 and 8 are the same number. Groups with the same number are equal.",
  },
  {
    n: 4, type: "short",
    question: "A balance has 9 cubes on the left and 6 cubes on the right. Are the sides equal or not equal?",
    answer: "Not equal", accept: ["not equal"],
    visual: {
      kind: "balance",
      left: { groups: [{ count: 9, tone: "a" }], label: "9 cubes" },
      right: { groups: [{ count: 6, tone: "a" }], label: "6 cubes" },
      tilt: "leftDown",
      caption: "9 cubes against 6 cubes. The pans do not sit level — the sides are not equal.",
    } satisfies VisualSpec,
    hints: [
      "How many cubes are on each pan?",
      "Compare: 9 and 6. Same or different numbers tip the pans.",
      "The numbers are different, so the sides are ___ equal.",
    ],
    wrongFeedback:
      "9 and 6 are not the same number, so the sides are not equal. The 9 side goes down.",
  },
  {
    n: 5, type: "short",
    question: "Mia puts 3 cubes on the left pan. How many cubes go on the right pan to make the pans level?",
    answer: "3",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 3, tone: "a" }], label: "3 cubes" },
      right: { groups: [], label: "?" },
      caption: "Mia put 3 cubes on the left pan. How many cubes must go on the right pan to make the pans level?",
    } satisfies VisualSpec,
    hints: [
      "What must be true for pans to be level?",
      "Level means equal - the same number on both pans. The left pan has 3.",
      "The right pan needs ___ cubes to match 3.",
    ],
    wrongFeedback:
      "Level pans need the same number on both sides. The left has 3, so the right needs 3.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A balance has 6 cubes on the left and 6 cubes on the right. Jon says: \"The sides are not equal.\" What did Jon get wrong?",
    choices: ["The sides are equal — 6 and 6 are the same number", "Jon is right — two pans can never hold the same", "The left side is more — it was counted first"], answer: "The sides are equal — 6 and 6 are the same number",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 6, tone: "a" }], label: "6 cubes" },
      right: { groups: [{ count: 6, tone: "a" }], label: "6 cubes" },
      caption: "6 and 6 are the same number. The pans sit level — the sides ARE equal. Jon got it wrong.",
    } satisfies VisualSpec,
    hints: [
      "Count both sides again, slowly.",
      "Jon compared 6 and 6. Equal means the SAME number on both sides - and 6 is the same as 6.",
      "6 and 6 -> the sides are ___ (Jon said the opposite).",
    ],
    wrongFeedback:
      "6 and 6 are the same number. Same numbers are equal, and the pans stay level.",
  },
  {
    n: 7, type: "short",
    question: "The right pan goes down. The left pan has 4 cubes. Does the right pan have more than 4, or fewer?",
    answer: "More than 4", accept: ["more than 4", "More"],
    hints: [
      "What does a pan do when it has more cubes?",
      "The going-down pan is the heavier one. Heavier means that pan holds the bigger number.",
      "The right pan went down, so it has ___ than 4 cubes.",
    ],
    wrongFeedback:
      "The pan that goes down is the heavier pan - it has more. So the right pan has more than 4 cubes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The left pan has 7 cubes. How many cubes go on the right pan to make the pans level?",
    answer: "7",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 7, tone: "a" }], label: "7 cubes" },
      right: { groups: [], label: "?" },
      caption: "7 cubes sit on the left pan. To level the pans, the right pan must hold the same number.",
    } satisfies VisualSpec,
    hints: [
      "What does \"level\" tell you about the two pans?",
      "Level pans are equal pans: both numbers must match. The left number is 7.",
      "To match 7, put ___ cubes on the right pan.",
    ],
    wrongFeedback:
      "Level means equal. The right pan needs the same number as the left pan: 7.",
  },
];
