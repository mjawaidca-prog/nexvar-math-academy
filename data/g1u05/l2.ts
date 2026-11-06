// Lesson G1U05 L2 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U05L2_GOAL =
  "I can start at the bigger number and count on to add.";

export const G1U05L2_VOCAB = [
  { term: "Count on", def: "start at one number and count up." },
  { term: "Number line", def: "a line of numbers in order." },
  { term: "Bigger number", def: "the number we start from when we count on." },
];

const G1U05L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 0,
    max: 12,
    start: 8,
    jumps: [{ from: 8, to: 11, label: "+ 3", hops: 3 }],
    caption: "Stand on 8. Hop 3 times: 9, 10, 11.",
  },
  paired: {
    kind: "numberLine",
    min: 0,
    max: 12,
    start: 9,
    jumps: [{ from: 9, to: 11, hops: 2 }],
    caption: "Start at 9, hop 2: 10, 11.",
  },
};

export const G1U05L2_TEACHING = {
  workedExample:
    "8 + 3 on the number line. Start at 8. Hop 3 times: 9, 10, 11. Land on 11. 8 + 3 = 11. Say it plainly: the first number tells where to stand. The second number tells how many hops.",
  selfExplanation: {
    prompt: "We start at 8 because...",
    choices: [
      "8 is the number we stand on first",
      "8 is where the hops end",
    ],
    answer: "8 is the number we stand on first",
  },
  paired: "9 + 2: start at 9, hop 2 - 10, 11. -> 11",
  faded:
    "\"7 + 3: start at 7, hop 3 - 8, 9, ___\" -> 10",
  visuals: G1U05L2_VISUALS,
};

export const G1U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the number line. 7 + 2 = ___",
    answer: "9",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 10,
      start: 7,
      jumps: [{ from: 7, to: 9, hops: 2 }],
      caption: "Start at 7, hop 2: 8, 9.",
    },
    hints: [
      "Stand on 7.",
      "Hop 2 times.",
      "Hop: 8, ___.",
    ],
    wrongFeedback:
      "Stand on 7. Hop 2: 8, 9. You land on 9.",
  },
  {
    n: 2, type: "short",
    question: "9 + 3 = ___",
    answer: "12",
    hints: [
      "Stand on 9.",
      "Hop 3 times.",
      "Hop: 10, 11, ___.",
    ],
    wrongFeedback:
      "Stand on 9. Hop 3: 10, 11, 12.",
  },
  {
    n: 3, type: "mc",
    question: "Start at 8 and count on 4. Where do you land?",
    choices: ["11", "12", "13"], answer: "12",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 14,
      start: 8,
      jumps: [{ from: 8, to: 12, hops: 4 }],
      caption: "Count on 4 from 8: 9, 10, 11, 12.",
    },
    hints: [
      "Stand on 8.",
      "Hop 4 times, one number per hop.",
      "Hop: 9, 10, 11, ___.",
    ],
    wrongFeedback:
      "Stand on 8. Hop 4 times: 9, 10, 11, 12.",
  },
  {
    n: 4, type: "short",
    question: "Sam has 11 pens. He buys 3 more pens. How many pens does Sam have now?",
    answer: "14 pens", accept: ["14"],
    hints: [
      "Sam's pens grow. Start at 11.",
      "Hop 3 more on the line.",
      "Hop: 12, 13, ___.",
    ],
    wrongFeedback:
      "Stand on 11. Hop 3: 12, 13, 14.",
  },
  {
    n: 5, type: "short",
    question: "6 + 8 = ___",
    answer: "14",
    hints: [
      "Start at the bigger number, 8.",
      "Count on 6 hops.",
      "Hop: 9, 10, 11, 12, 13, ___.",
    ],
    wrongFeedback:
      "Start at the bigger number, 8. Hop 6: 9, 10, 11, 12, 13, 14.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim adds 9 + 4. She starts at 9 and counts: 9, 10, 11, 12. She says the sum is 12. What did Kim do wrong?",
    choices: ["She counted the starting 9 as a hop", "She hopped too many times", "She stood on the wrong number"], answer: "She counted the starting 9 as a hop",
    hints: [
      "Stand on 9. Do not count the 9.",
      "Each hop lands on a NEW number.",
      "Hop 4 times: 10, 11, 12, ___.",
    ],
    wrongFeedback:
      "Stand ON the number. A hop must land on a new number. Count the hops, not the numbers you touch.",
  },
  {
    n: 7, type: "short",
    question: "12 + 5 = ___",
    answer: "17",
    hints: [
      "Stand on 12.",
      "Hop 5 times.",
      "Hop: 13, 14, 15, 16, ___.",
    ],
    wrongFeedback:
      "Stand on 12. Hop 5: 13, 14, 15, 16, 17.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bus has 13 kids. 6 more kids get on. How many kids are on the bus now?",
    answer: "19 kids", accept: ["19"],
    hints: [
      "The kids on the bus grow. Start at 13.",
      "Hop 6 more on the line.",
      "Hop: 14, 15, 16, 17, 18, ___.",
    ],
    wrongFeedback:
      "Stand on 13. Hop 6: 14, 15, 16, 17, 18, 19.",
  },
];
