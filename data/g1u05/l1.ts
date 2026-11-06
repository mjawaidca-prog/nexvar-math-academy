// Lesson G1U05 L1 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U05L1_GOAL =
  "I can put two groups together and find how many in all.";

export const G1U05L1_VOCAB = [
  { term: "Add", def: "to put groups together." },
  { term: "Sum", def: "how many in all after adding." },
  { term: "In all", def: "the whole amount after joining." },
  { term: "Plus sign (+)", def: "the sign that means add." },
];

const G1U05L1_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 6 }] },
      { dots: [{ tone: "b", count: 5 }] },
    ],
    joiner: "+",
    caption: "6 red counters and 5 blue counters, joined: 11 in all.",
  },
  paired: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 7 }] },
      { dots: [{ tone: "b", count: 4 }] },
    ],
    joiner: "+",
    caption: "7 + 4 = 11 stars.",
  },
};

export const G1U05L1_TEACHING = {
  workedExample:
    "6 red counters and 5 blue counters sit on a mat. Put the groups together. Count in all: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11. 6 + 5 = 11. The sum is 11. Say it plainly: adding joins two groups into one bigger group.",
  selfExplanation: {
    prompt: "We add here because...",
    choices: [
      "The two groups join into one group",
      "One group goes away",
    ],
    answer: "The two groups join into one group",
  },
  paired: "7 stars and 4 stars. Count in all. -> 7 + 4 = 11",
  faded:
    "\"8 + 3: say 8. Hop 3: 9, 10, ___.\" -> 11",
  visuals: G1U05L1_VISUALS,
};

export const G1U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5 + 4 = ___",
    answer: "9",
    hints: [
      "Join the groups.",
      "Say 5. Do not count it. Count 4 hops on your fingers.",
      "Hop: 6 (1), 7 (2), 8 (3), 9 (4). You land on ___.",
    ],
    wrongFeedback:
      "Say 5. Do not count it. Hop 4: 6, 7, 8, 9.",
  },
  {
    n: 2, type: "mc",
    question: "6 + 3 = ___",
    choices: ["8", "9", "10"], answer: "9",
    hints: [
      "Join the groups.",
      "Say 6. Do not count it. Count 3 hops on your fingers.",
      "Hop: 7 (1), 8 (2), 9 (3). You land on ___.",
    ],
    wrongFeedback:
      "Say 6. Do not count it. Hop 3: 7, 8, 9.",
  },
  {
    n: 3, type: "short",
    question: "A ten frame has 8 dots. 4 more dots are beside it. How many dots in all?",
    answer: "12 dots", accept: ["12"],
    hints: [
      "Join the groups.",
      "Say 8. Do not count it. Count 4 hops on your fingers.",
      "Hop: 9 (1), 10 (2), 11 (3), 12 (4). You land on ___.",
    ],
    wrongFeedback:
      "Say 8. Do not count it. Hop 4: 9, 10, 11, 12.",
  },
  {
    n: 4, type: "short",
    question: "Mia has 9 shells. She finds 3 more shells. How many shells does Mia have now?",
    answer: "12 shells", accept: ["12"],
    hints: [
      "Join the groups.",
      "Say 9. Do not count it. Count 3 hops on your fingers.",
      "Hop: 10 (1), 11 (2), 12 (3). You land on ___.",
    ],
    wrongFeedback:
      "Say 9. Do not count it. Hop 3: 10, 11, 12.",
  },
  {
    n: 5, type: "short",
    question: "9 + 6 = ___",
    answer: "15",
    hints: [
      "Fill the ten frame in your head first.",
      "9 needs 1 more to make 10. Take 1 from the 6.",
      "Now add 10 + 5 = ___.",
    ],
    wrongFeedback:
      "Fill the ten first: 9 and 1 more makes 10. 5 are left. 10 + 5 = 15.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom adds 7 + 5. He says the sum is 11. What did Tom do wrong?",
    choices: ["He counted one too few. The sum is 12", "He counted one too many", "He used the wrong two numbers"], answer: "He counted one too few. The sum is 12",
    hints: [
      "Check Tom's sum on a ten frame.",
      "7 dots, then add 5 more dots one at a time.",
      "The frame fills at 10, and 2 dots are left over: 10 + 2 = ___.",
    ],
    wrongFeedback:
      "Fill the ten first: 7 and 3 more makes 10. 2 are left. 10 + 2 = 12.",
  },
  {
    n: 7, type: "short",
    question: "One part is 6. The other part is 8. What is the whole?",
    answer: "14",
    hints: [
      "Join the groups.",
      "Say 6. Do not count it. Count 8 hops on your fingers.",
      "Hop: 7 (1), 8 (2), 9 (3), 10 (4), 11 (5), 12 (6), 13 (7), 14 (8). You land on ___.",
    ],
    wrongFeedback:
      "Say 6. Hop 8 times: 7, 8, 9, 10, 11, 12, 13, 14.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Ben has 8 cards. Ana gives him 7 more cards. How many cards does Ben have in all?",
    answer: "15 cards", accept: ["15"],
    hints: [
      "Ben's cards grow by 7.",
      "Fill the ten frame: 8 needs 2 more to make 10.",
      "Take 2 from the 7, then add 10 + 5 = ___.",
    ],
    wrongFeedback:
      "Fill the ten first: 8 and 2 more makes 10. 5 are left. 10 + 5 = 15.",
  },
];
