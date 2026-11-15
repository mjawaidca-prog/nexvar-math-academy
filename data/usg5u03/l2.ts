// Lesson USG5U03 L2 - CCSS 5.MD.B.2: fraction operations on line-plot data
import type { PracticeItem } from "../u04";
import type { USG5U03LessonData } from "./index";

export const USG5U03L2_GOAL =
  "I can use fraction operations on the data in a line plot (5.MD.B.2): find the total of all the measurements, the difference between the longest and the shortest, and redistribute the total equally to find the fair-share length of each piece.";

export const USG5U03L2_VOCAB = [
  { term: "Total", def: "the sum of every measurement in the data set: each value added once for every dot above it." },
  { term: "Difference", def: "the result of subtracting: the longest measurement minus the shortest tells how spread out the data is." },
  { term: "Fair share", def: "the length each piece would have if the total length were redistributed equally among all the pieces: total / number of pieces." },
  { term: "Redistribute", def: "to share a total out equally again, the way the standard's fair-share task cuts one long ribbon into equal shorter pieces." },
];

const RIBBONS_WE2 = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.5, count: 1 },
    { value: 0.75, count: 2 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Ribbon length (inches)",
  caption: "Ribbon lengths in inches: 1/2 (1 ribbon), 3/4 (2 ribbons), 1 (1 ribbon) - 4 ribbons in all.",
};

const BEADS_C = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.25, count: 1 },
    { value: 0.5, count: 2 },
    { value: 0.75, count: 1 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Bead string length (inches)",
  caption: "Bead string lengths in inches: 1/4 (1 string), 1/2 (2 strings), 3/4 (1 string), 1 (1 string) - 5 strings in all.",
};

const WIRES_D = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.5, count: 3 },
    { value: 0.75, count: 2 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Wire length (inches)",
  caption: "Wire lengths in inches: 1/2 (3 wires), 3/4 (2 wires), 1 (1 wire) - 6 wires in all.",
};

const STRIPS_GATE = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.25, count: 1 },
    { value: 0.5, count: 1 },
    { value: 0.75, count: 1 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Paper strip length (inches)",
  caption: "Paper strip lengths in inches: 1/4 (1 strip), 1/2 (1 strip), 3/4 (1 strip), 1 (1 strip) - 4 strips in all.",
};

export const USG5U03L2_TEACHING: USG5U03LessonData["teaching"] = {
  workedExample:
    "Use the ribbon plot: lengths in inches are 1/2 (1 ribbon), 3/4 (2 ribbons), 1 (1 ribbon) - the data set is 1/2, 3/4, 3/4, 1. Total: add every measurement once per dot: 1/2 + 3/4 + 3/4 + 1 = 2/4 + 3/4 + 3/4 + 4/4 = 12/4 = 3 inches of ribbon in all. Difference: longest minus shortest: 1 - 1/2 = 1/2 inch. Fair share (the standard's signature task): if the 3 inches of ribbon were cut and redistributed equally among the 4 ribbons, each piece would be total / number of pieces = 3 / 4 = 3/4 inch. Check the fair share by multiplying back: 4 x 3/4 = 3 inches, the total we started with. Notice the fair share, 3/4, is one of the plotted values here - that is a coincidence of this data set, not a rule.",
  selfExplanation: {
    prompt: "To find the fair-share length, why do you divide the total by the number of pieces?",
    choices: [
      "Because fair share means splitting the total equally, and dividing a total into equal shares is division",
      "Because the total is always the biggest number in a data set, so it must be the dividend in any calculation",
      "Because every line-plot question is answered by dividing the two biggest numbers in the data set",
    ],
    answer: "Because fair share means splitting the total equally, and dividing a total into equal shares is division",
  },
  paired:
    "Data set, in inches: 1/4, 1/2, 3/4, 1/2. Total: 1/4 + 1/2 + 3/4 + 1/2 = 1/4 + 2/4 + 3/4 + 2/4 = 8/4 = 2 inches. Difference: 3/4 - 1/4 = 2/4 = 1/2 inch. Fair share among 4 pieces: 2 / 4 = 1/2 inch. Check: 4 x 1/2 = 2 inches. Correct.",
  faded:
    "\"Data set, in inches: 1/2, 1, 1/2, 1. Total = ___ inches. Fair share among the 4 pieces = total / 4 = ___ inch.\" -> 3; 3/4",
  visuals: {
    workedExample: RIBBONS_WE2,
  },
};

export const USG5U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the bead string plot. Lengths in inches: 1/4 (1 string), 1/2 (2 strings), 3/4 (1 string), 1 (1 string). What is the total length of all the bead strings?",
    answer: "3 inches", accept: ["3", "3 in"],
    hints: [
      "Add every measurement once for every dot above it.",
      "The data set is 1/4, 1/2, 1/2, 3/4, 1. Rewrite in quarters and add.",
      "1/4 + 2/4 + 2/4 + 3/4 + 4/4 = 12/4.",
    ],
    wrongFeedback:
      "Add each value once per dot: 1/4 + 1/2 + 1/2 + 3/4 + 1 = 12/4 = 3 inches. Adding each different length only once (1/4 + 1/2 + 3/4 + 1 = 2 1/2) forgets that 1/2 appears twice.",
    visual: BEADS_C,
  },
  {
    n: 2, type: "short",
    question: "Look at the bead string plot. Lengths in inches: 1/4 (1 string), 1/2 (2 strings), 3/4 (1 string), 1 (1 string). What is the difference between the longest and the shortest string?",
    answer: "3/4 inch", accept: ["3/4", "3/4 in"],
    hints: [
      "Find the rightmost and leftmost stacks on the plot.",
      "Longest is 1 inch, shortest is 1/4 inch.",
      "Subtract: 1 - 1/4.",
    ],
    wrongFeedback:
      "The difference is longest minus shortest: 1 - 1/4 = 3/4 inch. Reading off the longest value alone (1 inch) does not compare the two ends of the data.",
    visual: BEADS_C,
  },
  {
    n: 3, type: "short",
    question: "Look at the bead string plot. Lengths in inches: 1/4 (1 string), 1/2 (2 strings), 3/4 (1 string), 1 (1 string). The strings' total length is 3 inches. If that total were redistributed equally among the 5 strings, how long would each string be?",
    answer: "3/5 inch", accept: ["3/5", "3/5 in"],
    hints: [
      "Fair share = total / number of pieces.",
      "The total is 3 inches and there are 5 strings.",
      "Write 3 / 5 as a fraction: the amount shared is the numerator.",
    ],
    wrongFeedback:
      "Redistribute the total equally: 3 inches / 5 strings = 3/5 inch each. Check: 5 x 3/5 = 3 inches, the total. An answer of 5/3 flips the division - it would make each share longer than the total being shared.",
    visual: BEADS_C,
  },
  {
    n: 4, type: "short",
    question: "Look at the wire plot. Lengths in inches: 1/2 (3 wires), 3/4 (2 wires), 1 (1 wire). What is the total length of all the wires?",
    answer: "4 inches", accept: ["4", "4 in"],
    hints: [
      "Add every measurement once for every dot: three 1/2s, two 3/4s and one 1.",
      "In halves: 1/2 + 1/2 + 1/2 = 1 1/2, and 3/4 + 3/4 = 1 1/2.",
      "Add the groups: 1 1/2 + 1 1/2 + 1.",
    ],
    wrongFeedback:
      "Count each dot: 1/2 + 1/2 + 1/2 + 3/4 + 3/4 + 1 = 1 1/2 + 1 1/2 + 1 = 4 inches. Adding each different length once (1/2 + 3/4 + 1 = 2 1/4) ignores the repeat dots.",
    visual: WIRES_D,
  },
  {
    n: 5, type: "short",
    question: "Look at the wire plot. Lengths in inches: 1/2 (3 wires), 3/4 (2 wires), 1 (1 wire). What is the difference between the longest and the shortest wire?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: [
      "Find the rightmost and leftmost values on the plot.",
      "Longest is 1 inch, shortest is 1/2 inch.",
      "Subtract: 1 - 1/2.",
    ],
    wrongFeedback:
      "The difference is 1 - 1/2 = 1/2 inch. The value 3/4 is in the middle of the data - the difference always uses the two ends, longest and shortest.",
    visual: WIRES_D,
  },
  {
    n: 6, type: "mc",
    question: "Look at the wire plot. Lengths in inches: 1/2 (3 wires), 3/4 (2 wires), 1 (1 wire). The wires' total length is 4 inches. If that total were redistributed equally among the 6 wires, how long would each wire be?",
    choices: ["1/2 inch", "2/3 inch", "3/4 inch", "4 inches"], answer: "2/3 inch",
    hints: [
      "Fair share = total / number of pieces.",
      "Divide 4 inches among 6 wires: 4 / 6.",
      "Simplify 4/6 to lowest terms.",
    ],
    wrongFeedback:
      "Redistribute the total: 4 / 6 = 2/3 inch per wire. Check: 6 x 2/3 = 4 inches, the total. The answer 3/4 inch is just a plotted value - a fair share must be computed from the total, not read off the axis.",
    visual: WIRES_D,
  },
  {
    n: 7, type: "short",
    question: "Three pieces of twine measure 7/8 inch, 5/8 inch and 3/4 inch. What is their total length?",
    answer: "2 1/4 inches", accept: ["18/8", "9/4", "2 1/4", "2 1/4 in"],
    hints: [
      "Rewrite all three lengths in eighths first.",
      "3/4 = 6/8, so add 7/8 + 5/8 + 6/8.",
      "The sum is 18/8 - rename it as a mixed number.",
    ],
    wrongFeedback:
      "In eighths: 7/8 + 5/8 + 6/8 = 18/8 = 2 1/4 inches. Adding the denominators too (18/20) breaks the parts - eighths stay eighths when you add them.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Four ribbons measure 1/2 inch, 1/4 inch, 3/4 inch and 1/2 inch. Sam adds them and says the total is 1 3/4 inches. Find Sam's mistake: what is the total really?",
    answer: "2 inches", accept: ["2", "2 in"],
    hints: [
      "Re-add the lengths yourself, in quarters.",
      "In quarters the lengths are 2/4, 1/4, 3/4 and 2/4.",
      "Add the numerators: 2 + 1 + 3 + 2, over 4.",
    ],
    wrongFeedback:
      "In quarters: 2/4 + 1/4 + 3/4 + 2/4 = 8/4 = 2 inches. Sam's 1 3/4 (7/4) dropped one quarter somewhere in the addition - re-adding in a common unit, quarters, keeps every part counted.",
  },
  {
    n: 9, type: "short",
    question: "Three strings measure 1/2 inch, 3/4 inch and 1/4 inch, a total of 1 1/2 inches. If that total length were redistributed equally among the 3 strings, how long would each string be?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: [
      "Fair share = total / number of pieces.",
      "Divide 1 1/2 inches among 3 strings.",
      "1 1/2 = 3/2, and (3/2) / 3 = 3/6 - simplify it.",
    ],
    wrongFeedback:
      "Redistribute: 1 1/2 / 3 = 3/6 = 1/2 inch per string. Check: 3 x 1/2 = 1 1/2 inches, the total. Dividing by the wrong count, or not dividing at all, breaks the check.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Look at the paper strip plot. Lengths in inches: 1/4 (1 strip), 1/2 (1 strip), 3/4 (1 strip), 1 (1 strip). (a) What is the total length of all the strips? (b) If that total were redistributed equally among the 4 strips, how long would each strip be?",
    answer: "(a) 2 1/2 inches (b) 5/8 inch", accept: ["2 1/2; 5/8", "(a) 2 1/2 in. (b) 5/8 in"],
    hints: [
      "(a) Add the four lengths in quarters. (b) Fair share = total / number of strips.",
      "(a) 1/4 + 2/4 + 3/4 + 4/4 = 10/4. (b) Divide that total by 4.",
      "(b) 2 1/2 = 5/2, and (5/2) / 4 = 5/8. Check: 4 x 5/8 = 20/8 = 2 1/2.",
    ],
    wrongFeedback:
      "(a) 1/4 + 1/2 + 3/4 + 1 = 10/4 = 2 1/2 inches. (b) Redistribute: 2 1/2 / 4 = 5/8 inch per strip - a length that is NOT one of the plotted values, which is fine: a fair share is computed from the total, not read off the axis. Check: 4 x 5/8 = 2 1/2 inches.",
    visual: STRIPS_GATE,
  },
];
