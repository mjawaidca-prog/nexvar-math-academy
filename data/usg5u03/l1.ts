// Lesson USG5U03 L1 - CCSS 5.MD.B.2: make a line plot of fractional measurements
import type { PracticeItem } from "../u04";
import type { USG5U03LessonData } from "./index";

export const USG5U03L1_GOAL =
  "I can make and read a line plot of measurements in fractions of a unit (5.MD.B.2) - halves, quarters and eighths of an inch - where each dot stands for one measurement, and I can count dots to answer questions about the data.";

export const USG5U03L1_VOCAB = [
  { term: "Line plot", def: "a display that stacks dots above a number line: one dot for each measurement, at the mark matching its value." },
  { term: "Data set", def: "the whole collection of measurements that were made, like the 8 ribbon lengths in the worked example." },
  { term: "Eighth", def: "one of 8 equal parts of a unit. On an inch line plot the marks can step by 1/8: 1/8, 1/4, 3/8, 1/2, 5/8, 3/4, 7/8, 1." },
  { term: "Most common value", def: "the measurement with the tallest stack of dots on the plot." },
];

const RIBBONS_WE = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.125,
  stacks: [
    { value: 0.25, count: 1 },
    { value: 0.5, count: 3 },
    { value: 0.75, count: 2 },
    { value: 0.875, count: 1 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Ribbon length (inches)",
  caption: "Ribbon lengths in inches: 1/4 (1 ribbon), 1/2 (3 ribbons), 3/4 (2 ribbons), 7/8 (1 ribbon), 1 (1 ribbon) - 8 ribbons in all.",
};

const SEEDLINGS = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.25, count: 1 },
    { value: 0.5, count: 2 },
    { value: 0.75, count: 3 },
    { value: 1, count: 1 },
  ],
  axisLabel: "Seedling height (inches)",
  caption: "Seedling heights in inches: 1/4 (1 plant), 1/2 (2 plants), 3/4 (3 plants), 1 (1 plant) - 7 plants in all.",
};

const CORDS = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.125,
  stacks: [
    { value: 0.5, count: 2 },
    { value: 0.625, count: 1 },
    { value: 0.75, count: 2 },
    { value: 0.875, count: 1 },
    { value: 1, count: 2 },
  ],
  axisLabel: "Cord length (inches)",
  caption: "Cord lengths in inches: 1/2 (2 cords), 5/8 (1 cord), 3/4 (2 cords), 7/8 (1 cord), 1 (2 cords) - 8 cords in all.",
};

const PENCILS_GATE = {
  kind: "dotPlot" as const,
  min: 0,
  max: 1.25,
  step: 0.25,
  stacks: [
    { value: 0.25, count: 2 },
    { value: 0.5, count: 3 },
    { value: 0.75, count: 1 },
    { value: 1, count: 2 },
  ],
  axisLabel: "Pencil length (inches)",
  caption: "Pencil lengths in inches: 1/4 (2 pencils), 1/2 (3 pencils), 3/4 (1 pencil), 1 (2 pencils).",
};

export const USG5U03L1_TEACHING: USG5U03LessonData["teaching"] = {
  workedExample:
    "A class measured 8 ribbons, in inches: 1/2, 3/4, 1/2, 1, 3/4, 1/2, 7/8, 1/4. Step 1 (build the axis): the measurements use halves, quarters and eighths, so the axis steps by 1/8 (0.125): marks at 1/8, 1/4, 3/8, 1/2, 5/8, 3/4, 7/8, 1. Step 2 (tally, then stack): count each value in the data set - 1/4 appears 1 time, 1/2 appears 3 times, 3/4 appears 2 times, 7/8 appears 1 time, 1 appears 1 time - and stack that many dots above each mark. Step 3 (check): the dots must total the size of the data set: 1 + 3 + 2 + 1 + 1 = 8 dots for 8 ribbons. Reading the finished plot: the tallest stack sits at 1/2, so 1/2 inch is the most common ribbon length.",
  selfExplanation: {
    prompt: "Why does this ribbon plot use axis steps of 1/8 instead of steps of 1/2?",
    choices: [
      "Steps of 1/8 look neater on the page",
      "Some measurements are eighths, so the axis needs an eighth mark for every value",
      "Because there are 8 ribbons, and the number of ribbons always sets the step size on the axis",
    ],
    answer: "Some measurements are eighths, so the axis needs an eighth mark for every value",
  },
  paired:
    "Make the plot for these string lengths, in inches: 1/4, 1/2, 1/4, 3/4. Tally: 1/4 appears 2 times, 1/2 appears 1 time, 3/4 appears 1 time. Stack 2 dots above 1/4, 1 dot above 1/2 and 1 dot above 3/4. Check: 2 + 1 + 1 = 4 dots for 4 strings. Correct.",
  faded:
    "\"Data set: 1/2, 1/2, 3/4, 1/4, 3/4, 3/4. Stack ___ dots above 1/2 and ___ dots above 3/4; the most common length is ___.\" -> 2; 3; 3/4",
  visuals: {
    workedExample: RIBBONS_WE,
  },
};

export const USG5U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the seedling line plot. Heights in inches: 1/4 (1 plant), 1/2 (2 plants), 3/4 (3 plants), 1 (1 plant). How many plants were measured in all?",
    answer: "7 plants", accept: ["7"],
    hints: [
      "Every dot is one plant. Count all the dots.",
      "Add the stack counts: 1 + 2 + 3 + 1.",
      "The total is the size of the whole data set.",
    ],
    wrongFeedback:
      "Count every dot: 1 + 2 + 3 + 1 = 7 plants. Counting only the stacks (4) counts the different heights, not the plants.",
    visual: SEEDLINGS,
  },
  {
    n: 2, type: "short",
    question: "Look at the seedling line plot. Heights in inches: 1/4 (1 plant), 1/2 (2 plants), 3/4 (3 plants), 1 (1 plant). How many seedlings are taller than 1/2 inch?",
    answer: "4 plants", accept: ["4"],
    hints: [
      "Taller than 1/2 inch means the marks to the RIGHT of 1/2 on the axis.",
      "Count the dots above 3/4 and above 1.",
      "Add the two stacks: 3 + 1.",
    ],
    wrongFeedback:
      "Seedlings taller than 1/2 inch are the stacks above 3/4 (3 dots) and above 1 (1 dot): 3 + 1 = 4 seedlings. The stack above 1/2 itself does not count - those seedlings are exactly 1/2 inch tall, not taller.",
    visual: SEEDLINGS,
  },
  {
    n: 3, type: "short",
    question: "Look at the seedling line plot. Heights in inches: 1/4 (1 plant), 1/2 (2 plants), 3/4 (3 plants), 1 (1 plant). What is the most common seedling height?",
    answer: "3/4 inch", accept: ["3/4", "3/4 in"],
    hints: [
      "The most common value has the tallest stack of dots.",
      "Which mark has 3 dots above it?",
      "Read the axis label under the tallest stack.",
    ],
    wrongFeedback:
      "The tallest stack (3 dots) sits above 3/4, so the most common height is 3/4 inch. The value 1/2 has only 2 dots, even though it sits in the middle of the axis.",
    visual: SEEDLINGS,
  },
  {
    n: 4, type: "short",
    question: "Look at the cord line plot. Lengths in inches: 1/2 (2 cords), 5/8 (1 cord), 3/4 (2 cords), 7/8 (1 cord), 1 (2 cords). How many cords are longer than 3/4 inch?",
    answer: "3 cords", accept: ["3"],
    hints: [
      "\"Longer than 3/4\" means the stacks to the RIGHT of the 3/4 mark - not the 3/4 stack itself.",
      "Count the dots above 7/8 and above 1.",
      "Add those two stack counts: 1 + 2.",
    ],
    wrongFeedback:
      "Longer than 3/4 inch means 7/8 and 1 only: 1 + 2 = 3 cords. Including the 3/4 stack itself (2 more) would answer \"3/4 inch or longer\", a different question.",
    visual: CORDS,
  },
  {
    n: 5, type: "short",
    question: "Look at the cord line plot. Lengths in inches: 1/2 (2 cords), 5/8 (1 cord), 3/4 (2 cords), 7/8 (1 cord), 1 (2 cords). How many cords are 3/4 inch long or shorter?",
    answer: "5 cords", accept: ["5"],
    hints: [
      "3/4 inch or shorter means the marks at 3/4 and to its LEFT.",
      "Count the dots above 1/2, 5/8, and 3/4.",
      "Add the three stacks: 2 + 1 + 2.",
    ],
    wrongFeedback:
      "Cords of 3/4 inch or shorter are the stacks above 1/2 (2 dots), 5/8 (1 dot), and 3/4 (2 dots): 2 + 1 + 2 = 5 cords. Do not include the 7/8 and 1 stacks - those cords are longer than 3/4 inch.",
    visual: CORDS,
  },
  {
    n: 6, type: "short",
    question: "Look at the cord line plot. Lengths in inches: 1/2 (2 cords), 5/8 (1 cord), 3/4 (2 cords), 7/8 (1 cord), 1 (2 cords). How many cords were measured in all?",
    answer: "8 cords", accept: ["8"],
    hints: [
      "Add all five stack counts.",
      "2 + 1 + 2 + 1 + 2.",
      "The total must match the size of the data set.",
    ],
    wrongFeedback:
      "Add every stack: 2 + 1 + 2 + 1 + 2 = 8 cords. Counting the stacks themselves (5) counts the different lengths, not the cords.",
    visual: CORDS,
  },
  {
    n: 7, type: "mc",
    question: "A data set of jump-rope measurements, in inches, is: 1/4, 1/2, 1/4, 3/4, 1/2, 1/4. On its line plot, how many dots go above 1/4?",
    choices: ["1", "2", "3", "6"], answer: "3",
    hints: [
      "Count how many times 1/4 appears in the list.",
      "Scan the list slowly: 1/4 appears in positions 1, 3 and 6.",
      "Each appearance earns one dot.",
    ],
    wrongFeedback:
      "The value 1/4 appears 3 times in the list, so 3 dots go above 1/4. The answer 6 counts every measurement in the data set, not just the 1/4s.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A line plot of screw lengths shows these stacks, in inches: 1/2 (2 screws), 3/4 (4 screws), 1 (1 screw). Kim counts the dots and says there are 6 screws in all. Find Kim's mistake: how many screws are there really?",
    answer: "7 screws", accept: ["7"],
    hints: [
      "Add the stack counts yourself instead of trusting Kim's total.",
      "2 + 4 + 1 - watch the middle stack.",
      "Kim's total is one short of the real sum.",
    ],
    wrongFeedback:
      "Add every stack: 2 + 4 + 1 = 7 screws. Kim's 6 dropped one screw from the count - a plot check always re-adds all the stacks, and the total must match the size of the data set.",
  },
  {
    n: 9, type: "short",
    question: "A data set of leaf lengths, in inches, is: 7/8, 1/2, 7/8, 3/4, 7/8, 1/2. On its line plot, how many dots go above 7/8?",
    answer: "3 dots", accept: ["3"],
    hints: [
      "Count how many times 7/8 appears in the list.",
      "Scan the list slowly: 7/8 appears in positions 1, 3 and 5.",
      "Each appearance earns one dot.",
    ],
    wrongFeedback:
      "The value 7/8 appears 3 times in the list, so 3 dots go above 7/8. The value 1/2 appears only 2 times - keep the values separate as you tally.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Look at the pencil line plot. Lengths in inches: 1/4 (2 pencils), 1/2 (3 pencils), 3/4 (1 pencil), 1 (2 pencils). (a) How many pencils were measured in all? (b) What is the most common pencil length?",
    answer: "(a) 8 (b) 1/2 inch", accept: ["8; 1/2 inch", "(a) 8 pencils. (b) 1/2 inch"],
    hints: [
      "(a) Add all the stack counts. (b) Find the tallest stack and read its mark.",
      "(a) 2 + 3 + 1 + 2. (b) The tallest stack has 3 dots.",
      "(b) Read the axis label under the 3-dot stack.",
    ],
    wrongFeedback:
      "(a) 2 + 3 + 1 + 2 = 8 pencils in all. (b) The tallest stack (3 dots) sits above 1/2, so the most common length is 1/2 inch - not 1/4, which is listed first but has only 2 dots.",
    visual: PENCILS_GATE,
  },
];
