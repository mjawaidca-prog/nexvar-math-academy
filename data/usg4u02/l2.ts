// Lesson USG4U02 L2 - US G4 solve problems from a line plot (CCSS 4.MD.B.4)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG4U02LessonData } from "./index";

export const USG4U02L2_GOAL =
  "I can solve addition and subtraction problems using a line plot of fractional measurements: total length, the difference between the longest and shortest, and how many are above a value.";

export const USG4U02L2_VOCAB = [
  { term: "Total length", def: "the sum of all the measurements: add each value once for every dot in its stack." },
  { term: "Difference", def: "the result of subtracting: longest length minus shortest length." },
  { term: "Longest", def: "the greatest measurement value that has a stack on the plot." },
  { term: "Shortest", def: "the least measurement value that has a stack on the plot." },
];

const LEAVES_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 2.5, max: 3.25, step: 0.25,
  stacks: [
    { value: 2.5, count: 2 },
    { value: 2.75, count: 1 },
    { value: 3, count: 3 },
    { value: 3.25, count: 2 },
  ],
  axisLabel: "Length (inches)",
  caption: "Leaves measured to the nearest fourth of an inch: 2 1/2 (2 leaves), 2 3/4 (1), 3 (3), 3 1/4 (2).",
};

const CRAYONS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 3.25, max: 4, step: 0.25,
  stacks: [
    { value: 3.25, count: 2 },
    { value: 3.5, count: 3 },
    { value: 3.75, count: 1 },
    { value: 4, count: 2 },
  ],
  axisLabel: "Length (inches)",
  caption: "Crayons measured to the nearest fourth of an inch: 3 1/4 (2 crayons), 3 1/2 (3), 3 3/4 (1), 4 (2).",
};

const STRIPS_PLOT: VisualSpec = {
  kind: "dotPlot",
  min: 5.25, max: 6.5, step: 0.25,
  stacks: [
    { value: 5.25, count: 1 },
    { value: 5.75, count: 2 },
    { value: 6, count: 2 },
    { value: 6.5, count: 3 },
  ],
  axisLabel: "Length (inches)",
  caption: "Paper strips measured to the nearest fourth of an inch: 5 1/4 (1 strip), 5 3/4 (2), 6 (2), 6 1/2 (3).",
};

export const USG4U02L2_TEACHING: USG4U02LessonData["teaching"] = {
  workedExample:
    "Use the leaf line plot: 2 1/2 inches (2 leaves), 2 3/4 (1), 3 (3), 3 1/4 (2). Problem 1 (total length): add each value once per dot. Stack sums: 2 x 2 1/2 = 5; 1 x 2 3/4 = 2 3/4; 3 x 3 = 9; 2 x 3 1/4 = 6 1/2. Total: 5 + 2 3/4 + 9 + 6 1/2 = 23 1/4 inches. Problem 2 (difference): longest 3 1/4 minus shortest 2 1/2: 3 1/4 - 2 1/2 = 3 1/4 - 2 2/4 = 3/4 of an inch. The key move in every total: a stack of n dots contributes its value n times - never just once.",
  selfExplanation: {
    prompt: "In the total, why is 3 counted three times?",
    choices: [
      "Three leaves measure 3 inches",
      "3 is the middle value on the axis",
      "Values near the top of a stack are worth more than values near the bottom of the same stack",
    ],
    answer: "Three leaves measure 3 inches",
  },
  paired:
    "Shells measure: 1 1/4 inches (2 shells), 1 1/2 (2), 1 3/4 (1). What is the total length of all the shells? Stack sums: 2 x 1 1/4 = 2 1/2; 2 x 1 1/2 = 3; 1 x 1 3/4 = 1 3/4. -> 2 1/2 + 3 + 1 3/4 = 7 1/4 inches",
  faded:
    "\"Longest 4 inches, shortest 3 1/4 inches: the difference is 4 - 3 1/4 = ___ inch.\" -> 3/4",
  visuals: {
    workedExample: LEAVES_PLOT,
  },
};

export const USG4U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). What is the total length of all the crayons laid end to end?",
    answer: "28 3/4 inches", accept: ["28 3/4", "28.75 inches"],
    hints: [
      "Add each value once per dot. Start with the stack sums.",
      "Stacks: 2 x 3 1/4 = 6 1/2; 3 x 3 1/2 = 10 1/2; 1 x 3 3/4 = 3 3/4; 2 x 4 = 8.",
      "Add the stack sums: 6 1/2 + 10 1/2 + 3 3/4 + 8.",
    ],
    wrongFeedback:
      "Stack sums: 6 1/2 + 10 1/2 + 3 3/4 + 8 = 28 3/4 inches. Adding each value only once (14 1/2) forgets that each stack holds several crayons.",
    visual: CRAYONS_PLOT,
  },
  {
    n: 2, type: "short",
    question: "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). What is the difference between the longest and shortest crayon lengths?",
    answer: "3/4 inch", accept: ["3/4", "0.75 inch"],
    hints: ["Longest is 4 and shortest is 3 1/4. Subtract.", "4 - 3 1/4: rewrite 4 as 3 4/4.", "3 4/4 - 3 1/4 = the difference."],
    wrongFeedback: "4 - 3 1/4 = 3/4 of an inch.",
    visual: CRAYONS_PLOT,
  },
  {
    n: 3, type: "short",
    question: "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). How many crayons are longer than 3 1/2 inches?",
    answer: "3", accept: ["3 crayons"],
    hints: ["Count only the stacks at 3 3/4 and 4.", "Those stacks have heights 1 and 2.", "Add the heights."],
    wrongFeedback: "Longer than 3 1/2: 1 crayon at 3 3/4 plus 2 crayons at 4 gives 3 crayons.",
    visual: CRAYONS_PLOT,
  },
  {
    n: 4, type: "short",
    question: "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). The two shortest crayons are laid end to end. What is their total length?",
    answer: "6 1/2 inches", accept: ["6 1/2", "6.5 inches"],
    hints: ["The shortest length is 3 1/4, and there are exactly 2 crayons with that length.", "Add 3 1/4 + 3 1/4.", "Two fourths make one half."],
    wrongFeedback: "The two shortest crayons each measure 3 1/4 inches: 3 1/4 + 3 1/4 = 6 1/2 inches.",
    visual: CRAYONS_PLOT,
  },
  {
    n: 5, type: "mc",
    question: "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). What is the total length of all the crayons in the stack for the longest length?",
    choices: ["8 inches", "4 inches", "2 inches", "12 inches"], answer: "8 inches",
    hints: ["The longest value is 4, and its stack has 2 crayons.", "Multiply the value by the stack height: 2 x 4.", "That product is the stack's total length."],
    wrongFeedback: "The stack for the longest length (4 inches) holds 2 crayons: 2 x 4 = 8 inches. 4 inches is just one crayon, and 2 is the count, not a length.",
    visual: CRAYONS_PLOT,
  },
  {
    n: 6, type: "short",
    question: "Use the paper-strip line plot (5 1/4: 1 strip, 5 3/4: 2, 6: 2, 6 1/2: 3). What is the difference between the longest and shortest strip lengths?",
    answer: "1 1/4 inches", accept: ["1 1/4", "1.25 inches"],
    hints: ["Longest is 6 1/2 and shortest is 5 1/4. Subtract.", "6 1/2 - 5 1/4: use fourths - 6 2/4 - 5 1/4.", "Subtract the whole numbers and the fourths separately."],
    wrongFeedback: "6 1/2 - 5 1/4 = 6 2/4 - 5 1/4 = 1 1/4 inches.",
    visual: STRIPS_PLOT,
  },
  {
    n: 7, type: "short",
    question: "Use the paper-strip line plot (5 1/4: 1 strip, 5 3/4: 2, 6: 2, 6 1/2: 3). How many strips measure 6 inches or longer?",
    answer: "5", accept: ["5 strips"],
    hints: ["'Or longer' includes the 6 stack and the 6 1/2 stack.", "Their heights are 2 and 3.", "Add the heights."],
    wrongFeedback: "6 inches or longer: 2 strips at 6 plus 3 strips at 6 1/2 gives 5 strips.",
    visual: STRIPS_PLOT,
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Use the paper-strip line plot (5 1/4: 1 strip, 5 3/4: 2, 6: 2, 6 1/2: 3). Zoe finds the total length by adding each value once: 5 1/4 + 5 3/4 + 6 + 6 1/2 = 23 1/2 inches. Find Zoe's mistake: what is the correct total length of all the strips?",
    answer: "48 1/4 inches", accept: ["48 1/4", "48.25 inches"],
    hints: [
      "Zoe counted each value once, but stacks hold more than one strip.",
      "Stack sums: 1 x 5 1/4 = 5 1/4; 2 x 5 3/4 = 11 1/2; 2 x 6 = 12; 3 x 6 1/2 = 19 1/2.",
      "Add the four stack sums.",
    ],
    wrongFeedback:
      "Each value must be added once per dot, not once per stack: 5 1/4 + 11 1/2 + 12 + 19 1/2 = 48 1/4 inches. Zoe's 23 1/2 counts only 4 strips instead of all 8.",
    visual: STRIPS_PLOT,
  },
  {
    n: 9, type: "short",
    question: "Use the paper-strip line plot (5 1/4: 1 strip, 5 3/4: 2, 6: 2, 6 1/2: 3). What is the total length of the strips in the shortest stack?",
    answer: "5 1/4 inches", accept: ["5 1/4", "5.25 inches"],
    hints: ["The shortest stack is at 5 1/4 and has just 1 strip.", "Multiply the value by the stack height: 1 x 5 1/4.", "One strip contributes its own length."],
    wrongFeedback: "The shortest stack holds 1 strip of 5 1/4 inches, so its total is 1 x 5 1/4 = 5 1/4 inches.",
    visual: STRIPS_PLOT,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Use the crayon line plot (3 1/4: 2 crayons, 3 1/2: 3, 3 3/4: 1, 4: 2). What is the total length of only the crayons that are longer than 3 1/2 inches?",
    answer: "11 3/4 inches", accept: ["11 3/4", "11.75 inches"],
    hints: [
      "Longer than 3 1/2 means the 3 3/4 stack and the 4 stack only.",
      "Stack sums: 1 x 3 3/4 and 2 x 4.",
      "Add 3 3/4 and 8.",
    ],
    wrongFeedback:
      "Only two stacks qualify: 1 x 3 3/4 = 3 3/4 and 2 x 4 = 8, for a total of 11 3/4 inches. Including the 3 1/2 stack would answer a different question.",
    visual: CRAYONS_PLOT,
  },
];
