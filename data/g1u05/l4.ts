// Lesson G1U05 L4 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U05L4_GOAL =
  "I can use a balance to show that two sums are equal.";

export const G1U05L4_VOCAB = [
  { term: "Balance", def: "a tool with two sides that can tip or stay flat." },
  { term: "Equal", def: "the same amount." },
  { term: "Level", def: "flat, not tipped to one side." },
];

const G1U05L4_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 6 }, { tone: "b", count: 4 }] },
      { dots: [{ tone: "result", count: 10 }] },
    ],
    joiner: "=",
    caption: "Left side: 6 + 4 = 10. Right side: 10. The two sides are equal — the balance stays level.",
  },
  paired: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 8 }, { tone: "b", count: 2 }] },
      { dots: [{ tone: "a", count: 5 }, { tone: "b", count: 5 }] },
    ],
    joiner: "=",
    caption: "8 + 2 = 10 and 5 + 5 = 10. Level.",
  },
};

export const G1U05L4_TEACHING = {
  workedExample:
    "Left side of the balance: 6 + 4 counters. Right side: 10 counters. Add the left side: 6 + 4 = 10. Both sides are 10, so the balance stays level. Say it plainly: a balance stays level when both sides are equal.",
  selfExplanation: {
    prompt: "The balance stays level when...",
    choices: [
      "Both sides are equal",
      "One side is heavier",
    ],
    answer: "Both sides are equal",
  },
  paired: "Left side: 8 + 2. Right side: 5 + 5. 8 + 2 = 10 and 5 + 5 = 10. -> Level - both sides are 10",
  faded:
    "\"7 + 3 = 10. 9 + 1 = ___. Both sums are ___.\" -> 10; equal",
  visuals: G1U05L4_VISUALS,
};

export const G1U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One side has 5 + 4 counters. The other side has 9 counters. Is the balance level? (yes / no)",
    answer: "Yes", accept: ["yes", "Yes. 5 + 4 = 9, so both sides are equal"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 5 }, { tone: "b", count: 4 }] },
        { dots: [{ tone: "result", count: 9 }] },
      ],
      joiner: "=",
      caption: "5 + 4 = 9 — the same as the other side. Level: yes.",
    },
    hints: [
      "Add the side with two groups first.",
      "5 + 4 makes what sum?",
      "5 + 4 = 9. The other side is also ___.",
    ],
    wrongFeedback:
      "Add the side with two groups: 5 + 4 = 9. Both sides are 9, so it is level.",
  },
  {
    n: 2, type: "short",
    question: "7 + 6 = ___",
    answer: "13",
    hints: [
      "Break the 6 into 3 and 3.",
      "First add 7 + 3 = 10.",
      "Then 10 + 3 = ___.",
    ],
    wrongFeedback:
      "Break the 6 into 3 and 3. 7 + 3 = 10, then 10 + 3 = 13.",
  },
  {
    n: 3, type: "mc",
    question: "Which sum is equal to 12?",
    choices: ["8 + 3", "9 + 3", "7 + 4"], answer: "9 + 3",
    hints: [
      "Add each pair in your head.",
      "One pair makes a ten and 2 more.",
      "Count on from 9: 10, 11, ___.",
    ],
    wrongFeedback:
      "Add each pair. 9 + 3 = 12. The other pairs do not make 12.",
  },
  {
    n: 4, type: "short",
    question: "Mia puts 6 blocks on one side of a balance. She puts 6 blocks on the other side. How many blocks in all?",
    answer: "12 blocks", accept: ["12"],
    hints: [
      "Join the two sides: 6 and 6.",
      "Count on from 6.",
      "Say 6. Do not count it. Hop: 7 (1), 8 (2), 9 (3), 10 (4), 11 (5), ___ (6).",
    ],
    wrongFeedback:
      "Join the two sides: 6 and 6. Say 6. Hop 6: 7, 8, 9, 10, 11, 12.",
  },
  {
    n: 5, type: "short",
    question: "One side has 11 counters. The other side has 6 + 4 counters. Which side has more counters?",
    answer: "The side with 11 counters", accept: ["The side with 11 counters. 6 + 4 = 10, and 10 is less than 11", "11 counters"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "result", count: 11 }] },
        { dots: [{ tone: "a", count: 6 }, { tone: "b", count: 4 }] },
      ],
      joiner: "=",
      caption: "11 counters against 6 + 4 = 10. The side with 11 has more.",
    },
    hints: [
      "Add the side with two groups.",
      "6 + 4 makes what sum?",
      "Compare: 10 and 11. Which is more?",
    ],
    wrongFeedback:
      "Add first: 6 + 4 = 10. 11 is more than 10, so the side with 11 has more.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay puts 8 + 4 counters on one side and 13 counters on the other side. He says, \"The balance is level.\" What is Jay wrong about?",
    answer: "8 + 4 = 12, not 13. The sides are not equal, so the balance tips to the side with 13", accept: ["8 + 4 = 12", "The sides are not equal"],
    hints: [
      "Add Jay's side with two groups.",
      "Count on from 8: 9, 10, 11, 12.",
      "Compare 12 and 13. Are they equal?",
    ],
    wrongFeedback:
      "Do not guess from how the counters LOOK. Add each side. Equal sums stay level; unequal sums tip.",
  },
  {
    n: 7, type: "short",
    question: "9 + 8 = ___",
    answer: "17",
    hints: [
      "Break the 8 into 1 and 7.",
      "First add 9 + 1 = 10.",
      "Then 10 + 7 = ___.",
    ],
    wrongFeedback:
      "Break the 8 into 1 and 7. 9 + 1 = 10, then 10 + 7 = 17.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Sam puts 9 + 5 crayons in a box. Kim puts 14 crayons in her box. Do the boxes have equal crayons? (yes / no)",
    answer: "Yes", accept: ["yes", "Yes. 9 + 5 = 14, and Kim has 14"],
    hints: [
      "Add Sam's two groups first.",
      "Move 1 from the 5 to make a ten: 10 + 4.",
      "Sam has 14. Compare with Kim's ___.",
    ],
    wrongFeedback:
      "Add Sam's groups: 9 + 5 = 14. Kim has 14 too. The boxes are equal.",
  },
];
