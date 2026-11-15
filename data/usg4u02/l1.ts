// Lesson USG4U02 L1 - US G4 build a line plot of fractional measurements (CCSS 4.MD.B.4)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG4U02LessonData } from "./index";

export const USG4U02L1_GOAL =
  "I can measure objects to the nearest half or fourth of an inch and build a line plot: one dot above each measurement value for every object with that length.";

export const USG4U02L1_VOCAB = [
  { term: "Line plot", def: "a graph with a number line. Dots are stacked above a value - one dot for each measurement with that value." },
  { term: "Fourth of an inch", def: "one of 4 equal parts of an inch. Lengths like 3 1/4 and 3 3/4 inches are measured in fourths." },
  { term: "Measurement", def: "a length found with a ruler, like 4 1/2 inches." },
  { term: "Stack", def: "the dots piled above one value. The stack's height is how many objects have that length." },
];

const STICKS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 3, max: 4, step: 0.25,
  stacks: [
    { value: 3, count: 1 },
    { value: 3.25, count: 1 },
    { value: 3.5, count: 2 },
    { value: 3.75, count: 1 },
    { value: 4, count: 1 },
  ],
  axisLabel: "Length (inches)",
  caption: "Craft sticks measured to the nearest fourth of an inch: 3 (1 stick), 3 1/4 (1), 3 1/2 (2), 3 3/4 (1), 4 (1).",
};

const RIBBONS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 5, max: 6, step: 0.5,
  stacks: [
    { value: 5, count: 1 },
    { value: 5.5, count: 2 },
    { value: 6, count: 1 },
  ],
  axisLabel: "Length (inches)",
  caption: "Ribbon pieces measured to the nearest half inch: 5 (1 piece), 5 1/2 (2 pieces), 6 (1 piece).",
};

const PENCILS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 4.25, max: 5, step: 0.25,
  stacks: [
    { value: 4.25, count: 2 },
    { value: 4.5, count: 3 },
    { value: 4.75, count: 1 },
    { value: 5, count: 2 },
  ],
  axisLabel: "Length (inches)",
  caption: "Pencils measured to the nearest fourth of an inch: 4 1/4 (2 pencils), 4 1/2 (3), 4 3/4 (1), 5 (2).",
};

const SCREWS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 1.5, max: 2.25, step: 0.25,
  stacks: [
    { value: 1.5, count: 2 },
    { value: 1.75, count: 2 },
    { value: 2, count: 4 },
    { value: 2.25, count: 1 },
  ],
  axisLabel: "Length (inches)",
  caption: "Screws measured to the nearest fourth of an inch: 1 1/2 (2 screws), 1 3/4 (2), 2 (4), 2 1/4 (1).",
};

export const USG4U02L1_TEACHING: USG4U02LessonData["teaching"] = {
  workedExample:
    "Six craft sticks are measured to the nearest fourth of an inch. The lengths are: 3, 3 1/4, 3 1/2, 3 1/2, 3 3/4, 4 inches. Step 1 (build the axis): the values run from 3 to 4, and the measurements use fourths, so mark the axis in steps of 1/4: 3, 3 1/4, 3 1/2, 3 3/4, 4. Step 2 (count each value): 3 appears 1 time, 3 1/4 appears 1 time, 3 1/2 appears 2 times, 3 3/4 appears 1 time, 4 appears 1 time. Step 3 (stack the dots): one dot per stick above its length - stacks of 1, 1, 2, 1, 1. Step 4 (check): 1 + 1 + 2 + 1 + 1 = 6 dots for 6 sticks. One measurement, one dot.",
  selfExplanation: {
    prompt: "Why is the axis of the craft-stick plot marked in steps of 1/4?",
    choices: [
      "The lengths were measured in fourths",
      "Fourths are always used on every line plot, even when the data was measured only in whole numbers and halves",
      "The axis needed more marks to look full",
    ],
    answer: "The lengths were measured in fourths",
  },
  paired:
    "Ribbon pieces measure 5, 5 1/2, 5 1/2 and 6 inches. On the ribbon line plot, how many dots go above 5 1/2? -> 2 dots, one for each piece with that length",
  faded:
    "\"A stack of 3 dots above 2 1/4 on a line plot means ___ objects measure 2 1/4 inches.\" -> 3",
  visuals: {
    workedExample: STICKS_PLOT,
    paired: RIBBONS_PLOT,
  },
};

export const USG4U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the pencil line plot. The pencils measure: 4 1/4 inches (2 pencils), 4 1/2 inches (3 pencils), 4 3/4 inches (1 pencil), 5 inches (2 pencils). How many pencils measure 4 1/2 inches?",
    answer: "3", accept: ["3 pencils"],
    hints: ["Find the stack above 4 1/2 and read its height.", "The stack above 4 1/2 is the tallest stack.", "Its height is the count for that length."],
    wrongFeedback: "The stack above 4 1/2 inches has 3 dots, and each dot is one pencil: 3 pencils.",
    visual: PENCILS_PLOT,
  },
  {
    n: 2, type: "short",
    question: "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). What is the longest pencil length?",
    answer: "5 inches", accept: ["5", "5 in"],
    hints: ["The longest length is the rightmost value with a stack.", "Stacks reach as far right as 5.", "That value is the longest length."],
    wrongFeedback: "The rightmost stack sits above 5, so the longest pencil is 5 inches long.",
    visual: PENCILS_PLOT,
  },
  {
    n: 3, type: "short",
    question: "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). How many pencils were measured in all?",
    answer: "8", accept: ["8 pencils"],
    hints: ["Add all the stack heights: every dot is one pencil.", "The heights are 2, 3, 1, 2.", "Add them in pairs: 2 + 3 and 1 + 2, then add the pair totals."],
    wrongFeedback: "Total dots = 2 + 3 + 1 + 2 = 8, so 8 pencils were measured.",
    visual: PENCILS_PLOT,
  },
  {
    n: 4, type: "short",
    question: "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). What is the shortest pencil length?",
    answer: "4 1/4 inches", accept: ["4 1/4", "4.25 inches"],
    hints: ["The shortest length is the leftmost value with a stack.", "The leftmost stack sits above the smallest length.", "Read that value: it uses fourths."],
    wrongFeedback: "The leftmost stack is above 4 1/4, so the shortest pencil is 4 1/4 inches long.",
    visual: PENCILS_PLOT,
  },
  {
    n: 5, type: "short",
    question: "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). How many pencils are longer than 4 1/2 inches?",
    answer: "3", accept: ["3 pencils"],
    hints: ["Longer than 4 1/2 means the stacks at 4 3/4 and 5 only.", "Those stacks have heights 1 and 2.", "Add the two heights."],
    wrongFeedback: "Longer than 4 1/2: the 4 3/4 stack (1) plus the 5 stack (2) gives 1 + 2 = 3 pencils. The 4 1/2 stack itself does not count - it is not longer than 4 1/2.",
    visual: PENCILS_PLOT,
  },
  {
    n: 6, type: "short",
    question: "Use the screw line plot. The screws measure: 1 1/2 inches (2 screws), 1 3/4 inches (2 screws), 2 inches (4 screws), 2 1/4 inches (1 screw). How many screws measure 2 inches?",
    answer: "4", accept: ["4 screws"],
    hints: ["Find the stack above 2 and read its height.", "The 2-inch stack is the tallest one on this plot.", "Its height is the count."],
    wrongFeedback: "The stack above 2 inches has 4 dots: 4 screws measure 2 inches.",
    visual: SCREWS_PLOT,
  },
  {
    n: 7, type: "short",
    question: "Use the screw line plot (1 1/2: 2 screws, 1 3/4: 2, 2: 4, 2 1/4: 1). How many screws were measured in all?",
    answer: "9", accept: ["9 screws"],
    hints: ["Add the stack heights.", "The heights are 2, 2, 4, 1.", "2 + 2 = 4 and 4 + 1 = 5; add the pair totals."],
    wrongFeedback: "Total dots = 2 + 2 + 4 + 1 = 9 screws.",
    visual: SCREWS_PLOT,
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Use the screw line plot (1 1/2: 2 screws, 1 3/4: 2, 2: 4, 2 1/4: 1). Ben counts the screws longer than 1 3/4 inches and says there are 9, because 9 screws were measured in all. Find Ben's mistake: how many screws are actually longer than 1 3/4 inches?",
    answer: "5", accept: ["5 screws"],
    hints: [
      "Longer than 1 3/4 means only the stacks at 2 and 2 1/4.",
      "Those stacks have heights 4 and 1.",
      "Add the two heights - do not use the total.",
    ],
    wrongFeedback:
      "Ben used the total number of screws instead of counting only the stacks past 1 3/4. Longer than 1 3/4: 4 screws at 2 inches plus 1 screw at 2 1/4 inches = 5 screws.",
    visual: SCREWS_PLOT,
  },
  {
    n: 9, type: "mc",
    question: "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). Which length was measured most often?",
    choices: ["4 1/2 inches", "4 1/4 inches", "4 3/4 inches", "5 inches"], answer: "4 1/2 inches",
    hints: ["The most common length has the tallest stack.", "The stack heights are 2, 3, 1, 2.", "The height 3 belongs to one length - which one?"],
    wrongFeedback: "The tallest stack has 3 dots and sits above 4 1/2 inches, so 4 1/2 inches was measured most often.",
    visual: PENCILS_PLOT,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Use the pencil line plot (4 1/4: 2 pencils, 4 1/2: 3, 4 3/4: 1, 5: 2). How many pencils measure 4 1/2 inches or longer?",
    answer: "6", accept: ["6 pencils"],
    hints: [
      "'Or longer' includes the 4 1/2 stack itself, plus every stack to its right.",
      "Add the heights at 4 1/2, 4 3/4 and 5.",
      "The heights are 3, 1 and 2.",
    ],
    wrongFeedback:
      "4 1/2 inches or longer: 3 + 1 + 2 = 6 pencils. (Unlike 'longer than', the phrase 'or longer' includes the 4 1/2 stack.)",
    visual: PENCILS_PLOT,
  },
];
