// Lesson G1U05 L5 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U05L5_GOAL =
  "I can read a story, find the two numbers, and add to solve.";

export const G1U05L5_VOCAB = [
  { term: "Story problem", def: "a problem told in words." },
  { term: "Join", def: "put two groups together." },
  { term: "Altogether", def: "how many in all." },
];

const G1U05L5_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 8 }] },
      { dots: [{ tone: "b", count: 6 }] },
    ],
    joiner: "+",
    caption: "Find the two numbers: 8 marbles, then 6 more. Joining means add: 8 + 6 = 14.",
  },
  paired: {
    kind: "array",
    layout: "groups",
    clusters: [
      { dots: [{ tone: "a", count: 7 }] },
      { dots: [{ tone: "b", count: 8 }] },
    ],
    joiner: "+",
    caption: "7 + 8 = 15 toy cars.",
  },
};

export const G1U05L5_TEACHING = {
  workedExample:
    "\"Nia has 8 marbles. She gets 6 more marbles. How many marbles does Nia have now?\" The story says \"gets more,\" so the group grows. Add: 8 + 6 = 14. Nia has 14 marbles. Say it plainly: first find the two numbers. Then ask: do they join, or does one go away?",
  selfExplanation: {
    prompt: "The story says 'gets more,' so I...",
    choices: [
      "Add",
      "Take away",
    ],
    answer: "Add",
  },
  paired: "\"Omar has 7 toy cars. He gets 8 more toy cars. How many toy cars does Omar have now?\" -> 7 + 8 = 15",
  faded:
    "\"A hen lays 9 eggs. Then it lays 5 more eggs. 9 + 5 = ___\" -> 14",
  visuals: G1U05L5_VISUALS,
};

export const G1U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Zoe has 6 pencils. She buys 7 more pencils. How many pencils does Zoe have now?",
    answer: "13 pencils", accept: ["13"],
    hints: [
      "Find the two numbers in the story.",
      "Zoe's pencils grow. Add 6 + 7.",
      "Break 7 into 4 and 3: 6 + 4 = 10, then 10 + 3 = ___.",
    ],
    wrongFeedback:
      "The pencils grow, so add. Break 7 into 4 and 3: 6 + 4 = 10, then 10 + 3 = 13.",
  },
  {
    n: 2, type: "short",
    question: "A farmer has 9 goats. He gets 8 more goats. How many goats does he have now?",
    answer: "17 goats", accept: ["17"],
    hints: [
      "The goats grow from 9 by 8 more.",
      "Move 1 from the 8 to make a ten.",
      "7 are left: 10 + 7 = ___.",
    ],
    wrongFeedback:
      "The goats grow, so add. Move 1 from the 8: 10 + 7 = 17.",
  },
  {
    n: 3, type: "mc",
    question: "Ben has 5 red pens and 6 blue pens. How many pens in all?",
    choices: ["10", "11", "12"], answer: "11",
    hints: [
      "Two parts: 5 red and 6 blue.",
      "Count on from 6.",
      "Hop: 7, 8, 9, 10, ___.",
    ],
    wrongFeedback:
      "Join the two parts. Count on from 6: 7, 8, 9, 10, 11.",
  },
  {
    n: 4, type: "short",
    question: "There are 12 ants on a leaf. 4 more ants climb on. How many ants are on the leaf now?",
    answer: "16 ants", accept: ["16"],
    hints: [
      "Start with 12 ants.",
      "4 more join. Count on 4.",
      "Hop: 13, 14, 15, ___.",
    ],
    wrongFeedback:
      "4 more ants join. Count on from 12: 13, 14, 15, 16.",
  },
  {
    n: 5, type: "short",
    question: "Lily reads 8 pages today. She reads 8 pages tonight. How many pages does Lily read in all?",
    answer: "16 pages", accept: ["16"],
    hints: [
      "Join the two parts: 8 and 8.",
      "Break one 8 into 2 and 6. First 8 + 2 = 10.",
      "Then 10 + 6 = ___.",
    ],
    wrongFeedback:
      "Join the two parts: 8 and 8. Break one 8 into 2 and 6: 8 + 2 = 10, then 10 + 6 = 16.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Story: \"A class has 9 girls and 7 boys. How many children are in the class?\" Max writes 9 - 7 = 2. What did Max do wrong?",
    choices: ["He took away, but the story joins the groups - he should add", "Nothing is wrong. The answer is 2", "He used the wrong numbers from the story"], answer: "He took away, but the story joins the groups - he should add",
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 9 }] },
        { dots: [{ tone: "b", count: 7 }] },
      ],
      joiner: "+",
      caption: "The class joins 9 girls and 7 boys — joining is addition: 9 + 7 = 16, not 9 − 7.",
    },
    hints: [
      "Do the girls and boys join into one class?",
      "Joining means add. Write the sum.",
      "Move 1 from the 7: 10 + 6 = ___.",
    ],
    wrongFeedback:
      "Do the girls and boys make one class? Yes. One group in all. That means add: 9 + 7 = 16.",
  },
  {
    n: 7, type: "short",
    question: "There are 14 bees by a hive. 5 more bees fly in. How many bees are there now?",
    answer: "19 bees", accept: ["19"],
    hints: [
      "Start with 14 bees.",
      "5 more join. Count on 5.",
      "Hop: 15, 16, 17, 18, ___.",
    ],
    wrongFeedback:
      "5 more bees join. Count on from 14: 15, 16, 17, 18, 19.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Sara has 9 ribbons. Her friend gives her 9 more ribbons. How many ribbons does Sara have in all?",
    answer: "18 ribbons", accept: ["18"],
    hints: [
      "Join the two parts: 9 and 9.",
      "Move 1 from one 9 to make a ten.",
      "8 are left: 10 + 8 = ___.",
    ],
    wrongFeedback:
      "Join the two parts: 9 and 9. Move 1 to make a ten: 10 + 8 = 18.",
  },
];
