// Lesson U01 L3 — transcribed from curriculum/content/U01-L3-comparing-and-ordering.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L3_GOAL =
  "I can compare any two positive or negative numbers and put a set of them in order, using the number line: further right means greater, and for two negatives, the one closer to zero is greater.";

export const U01L3_VOCAB = [
  { term: "Greater than (>)", def: "the number further right on the number line: 2 > -5." },
  { term: "Less than (<)", def: "the number further left on the number line: -5 < 2. The symbol always points at the smaller number." },
  { term: "Order", def: "listing numbers from least to greatest (smallest first) or greatest to least. On the line, least to greatest is left to right." },
];

export const U01L3_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "Compare -3 and 2; compare -5 and 0. Step 1: Plot both numbers. On the line, the number further RIGHT is greater. Step 2: 2 sits to the right of -3, so 2 > -3. Rule that never fails: every positive number is greater than every negative number. Step 3: 0 sits to the right of -5, so 0 > -5. Zero is greater than every negative and less than every positive. Position decides. Right beats left, always.",
  selfExplanation: {
    prompt: "Why is -1 greater than -100?",
    choices: [
      "-1 sits further right on the number line, closer to zero",
      "It isn't - 100 is a bigger number",
      "Because -1 has a smaller minus sign",
    ],
    answer: "-1 sits further right on the number line, closer to zero",
  },
  paired: "Compare: -7 ___ 1 -> -7 < 1",
  faded: "\"-4 is to the ___ of 0, so -4 ___ 0.\" -> left; <",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -6, max: 3,
      points: [
        { value: -3, label: "−3" },
        { value: 2, label: "2" },
        { value: -5, label: "−5", labelSide: "below" },
        { value: 0, label: "0", labelSide: "below" },
      ],
      caption: "Further right is greater: 2 > −3, and 0 > −5. Every positive beats every negative.",
    },
    paired: {
      kind: "numberLine", min: -8, max: 2,
      points: [{ value: -7, label: "−7" }, { value: 1, label: "1" }],
      caption: "1 sits to the right of −7, so −7 < 1.",
    },
  },
};

export const U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write > or < : -5 ___ 3",
    answer: "<", accept: ["-5 < 3"],
    hints: [
      "Which number is positive, and where do positives sit compared to negatives?",
      "Plot both: -5 far left, 3 right of zero.",
      "Right beats left: -5 < 3.",
    ],
    wrongFeedback:
      "Comparing 5 and 3 without the signs makes -5 look greater. On the line -5 sits far left of zero and 3 sits right of zero, and further right is greater, so -5 < 3.",
  },
  {
    n: 2, type: "short",
    question: "Write > or < : -1 ___ -6",
    answer: ">", accept: ["-1 > -6"],
    hints: [
      "Both are negative - which one is closer to zero?",
      "On the line, -1 is to the right of -6.",
      "Closer to zero means further right, so -1 > -6.",
    ],
    wrongFeedback:
      "Comparing 1 and 6 as positive numbers flips this pair: -6 is further from zero on the left, so it sits further left. -1 is closer to zero and further right, so -1 > -6.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is the greatest?",
    choices: ["-2", "-10", "0", "-5"], answer: "0",
    hints: [
      "Three choices are negative. Where does 0 sit compared to any negative?",
      "On the line: -10, -5, -2 are all left of 0.",
      "Zero is to the right of every negative, so 0 is greatest. (-10 is the trap: biggest magnitude, smallest number.)",
    ],
    wrongFeedback:
      "Zero sits to the right of every negative number, so zero is greater than all of them - including -2 and -10.",
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: -4, 2, -7, 0",
    answer: "-7, -4, 0, 2",
    hints: [
      "Start with the negatives: which negative is furthest left?",
      "Plot all four: -7 furthest left, then -4, then 0, then 2.",
      "Least to greatest reads left to right: -7, -4, 0, 2.",
    ],
    wrongFeedback:
      "Ordering the negatives as -4 before -7 follows their magnitudes instead of their positions. On the line -7 is furthest left, then -4, then 0, then 2, so least to greatest is -7, -4, 0, 2.",
    visual: {
      kind: "numberLine", min: -8, max: 3,
      points: [{ value: -7, label: "−7" }, { value: -4, label: "−4" }, { value: 0, label: "0" }, { value: 2, label: "2" }],
      caption: "Read the line left to right: −7, −4, 0, 2.",
    },
  },
  {
    n: 5, type: "short",
    question: "Calgary recorded -8°C, Edmonton -13°C, and Banff -3°C. Order the cities from coldest to warmest.",
    answer: "Edmonton (-13°C), Calgary (-8°C), Banff (-3°C)", accept: ["Edmonton, Calgary, Banff", "-13, -8, -3"],
    hints: [
      "Coldest means furthest below zero - the least number.",
      "Magnitudes on the thermometer: 13, 8, 3 below zero.",
      "Furthest below zero is coldest: -13, then -8, then -3.",
    ],
    wrongFeedback:
      "Putting -3 first treats the smallest distance below zero as the coldest. Coldest means furthest below zero: -13 is 13 below zero, then -8, then -3, so the order is Edmonton (-13°C), Calgary (-8°C), Banff (-3°C).",
    visual: {
      kind: "numberLine", min: -15, max: 0, step: 5,
      points: [
        { value: -13, label: "Edmonton: −13°C" },
        { value: -8, label: "Calgary: −8°C" },
        { value: -3, label: "Banff: −3°C" },
      ],
      caption: "Coldest is furthest left: Edmonton, then Calgary, then Banff.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which statement is true?",
    choices: ["-9 > -4", "-4 > -9", "-9 = -4", "-4 < -9"], answer: "-4 > -9",
    hints: [
      "Only one statement can match the number line - plot -9 and -4.",
      "-4 is closer to zero, so it sits further right.",
      "Further right is greater: -4 > -9.",
    ],
    wrongFeedback:
      "The statement -9 > -4 compares the magnitudes 9 and 4 and ignores position. On the line -9 is further left and -4 is closer to zero and further right, so the true statement is -4 > -9.",
  },
  {
    n: 7, type: "short",
    question: "Write a number that is between -6 and -2.",
    answer: "-4", accept: ["-5", "-3"],
    hints: [
      "Between means it must sit between the two points on the line.",
      "Mark -6 and -2 and look at the positions in the middle.",
      "-5, -4, and -3 all sit between them.",
    ],
    wrongFeedback:
      "Picking by magnitude alone can land outside the segment, past -6 on the left or past -2 on the right. Between means sitting between the two points on the line, so -5, -4, and -3 fit - for example, -4.",
    visual: {
      kind: "numberLine", min: -7, max: -1,
      points: [{ value: -6, label: "−6" }, { value: -2, label: "−2" }],
      bracket: { from: -6, to: -2, label: "between: ?" },
      caption: "The answer must land inside the bracket, between −6 and −2 on the line.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ari says: \"-12 > -3, because 12 is bigger than 3.\" Find Ari's mistake and write the correct comparison.",
    answer: "-12 < -3", accept: ["-12 is less than -3"],
    hints: [
      "Plot -12 and -3. Which one is further right?",
      "For negatives, bigger magnitude means further from zero on the LEFT - smaller, not greater.",
      "-3 is closer to zero and further right, so -12 < -3.",
    ],
    wrongFeedback:
      "12 is a bigger distance than 3 - but for a negative number, a bigger distance from zero means further LEFT, which is smaller. Always place the numbers on the line before you decide.",
  },
  {
    n: 9, type: "short",
    question: "Ana's balance is -$4, Ben's is -$9, and Cy's is -$1. Who owes the most money? Who owes the least?",
    answer: "Ben owes the most ($9); Cy owes the least ($1).", accept: ["Ben owes the most; Cy owes the least", "Ben; Cy"],
    hints: [
      "Owing the most means the biggest distance below $0 - which balance has the biggest magnitude?",
      "Line the balances up: -9 is furthest on the owing side; -1 is closest to $0.",
      "Ben's -$9 is the biggest debt; Cy's -$1 is the smallest.",
    ],
    wrongFeedback:
      "Reading the balances from smallest to largest reverses owing: -$1 is the greatest balance but the smallest debt, only $1 below $0. The balance furthest below $0 is -$9, so Ben owes the most ($9) and Cy owes the least ($1).",
    visual: {
      kind: "numberLine", min: -10, max: 0,
      points: [{ value: -9, label: "Ben: −$9" }, { value: -4, label: "Ana: −$4" }, { value: -1, label: "Cy: −$1" }],
      caption: "The three balances on the owing side of $0: the balance furthest from $0 is the biggest debt, and the balance closest to $0 is the smallest debt.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full ordering",
    question: "Order from greatest to least: 5, -2, -11, 3, 0",
    answer: "5, 3, 0, -2, -11",
    hints: [
      "Split the list: positives first (biggest first), then zero, then negatives.",
      "For the negatives, which is closer to zero? That one comes first in greatest-to-least order.",
      "Positives 5, 3; then 0; then -2 (closer to zero), then -11.",
    ],
    wrongFeedback:
      "Placing -11 before -2 in greatest-to-least order follows magnitude instead of position: -11 is further left, so it is smaller. After 5, 3, and 0, the negatives run -2 (closer to zero) then -11, giving 5, 3, 0, -2, -11.",
  },
];
