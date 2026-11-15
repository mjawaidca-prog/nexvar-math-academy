// Lesson USG6U02 L2 - US G6 6.SP.A.3 and 6.SP.B.5 mean and median
import type { PracticeItem } from "../u04";
import type { USG6U02LessonData } from "./index";

export const USG6U02L2_GOAL =
  "I can find the mean of a data set as a fair share (levelling) and the median as the middle value, and say what each one tells about the center.";

export const USG6U02L2_VOCAB = [
  { term: "Mean", def: "the fair-share value: add all the values and divide by how many there are. It is the level the bars would reach if the total were shared equally." },
  { term: "Median", def: "the middle value when the data are written in order; with an even count, the mean of the two middle values." },
  { term: "Measure of center", def: "a single number that summarizes where a distribution is centered, like the mean or the median." },
];

const SCORES_GRAPH = {
  kind: "graph" as const,
  xRange: [0, 5] as [number, number],
  yRange: [0, 10] as [number, number],
  yStep: 2,
  bars: [
    { label: "Game 1", value: 4 },
    { label: "Game 2", value: 6 },
    { label: "Game 3", value: 5 },
    { label: "Game 4", value: 9 },
    { label: "Game 5", value: 6 },
  ],
  levelLine: { value: 6, label: "Mean = 6" },
  axisLabels: { x: "Game", y: "Points" },
  caption: "Points in 5 games: 4, 6, 5, 9, 6. The total is 30, and levelling the bars to one height gives 30 / 5 = 6 points per game - the mean, shown by the dashed line.",
};

export const USG6U02L2_TEACHING: USG6U02LessonData["teaching"] = {
  workedExample:
    "Points scored in 5 games: 4, 6, 5, 9, 6. MEAN as fair share: imagine levelling the bars so every game has the same height without changing the total. Total = 4 + 6 + 5 + 9 + 6 = 30 points, shared over 5 games: 30 / 5 = 6. The mean is 6 points - the dashed line on the graph. MEDIAN as middle value: write the data in order: 4, 5, 6, 6, 9. The middle (3rd) value is 6, so the median is also 6. Both centers agree here because the data are fairly balanced. The mean uses every value; the median only uses position - that difference matters in the next lessons.",
  selfExplanation: {
    prompt: "The mean is called a fair share because...",
    choices: [
      "It is the biggest value",
      "It levels the total out equally",
      "It is always the value that appears most often in any data set you could ever collect",
    ],
    answer: "It levels the total out equally",
  },
  paired:
    "Find the mean and median of 3, 7, 8, 9, 13. -> Total = 40, and 40 / 5 = 8, so the mean is 8. Ordered, the data already are in order, and the middle (3rd) value is 8, so the median is 8 too.",
  faded:
    "\"For 2, 6, 7, 9: the total is ___, there are ___ values, so the mean is ___ / ___ = ___.\" -> 24; 4; 24; 4; 6",
  visuals: {
    workedExample: SCORES_GRAPH,
  },
};

export const USG6U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 3, 5, 7, 9.",
    answer: "6", accept: ["6 points"],
    hints: [
      "Add all the values, then divide by how many there are.",
      "The total is 24 and there are 4 values.",
      "Compute 24 / 4.",
    ],
    wrongFeedback:
      "The total is 3 + 5 + 7 + 9 = 24, and 24 / 4 = 6. The mean levels the total over all 4 values - dividing by anything else does not share it fairly.",
  },
  {
    n: 2, type: "short",
    question: "Find the median of 2, 8, 5, 9, 6.",
    answer: "6", accept: ["6 points"],
    hints: [
      "The median is positional: write the values in order first.",
      "In order: 2, 5, 6, 8, 9.",
      "With 5 values, the median is the 3rd one.",
    ],
    wrongFeedback:
      "In order the data are 2, 5, 6, 8, 9, and the middle (3rd) value is 6. Reading the middle of the unordered list gives 5, which is why ordering always comes first.",
  },
  {
    n: 3, type: "short",
    question: "Find the mean of 10, 12, 8, 14, 16.",
    answer: "12", accept: ["12 points"],
    hints: [
      "Add all five values first.",
      "The total is 60.",
      "Divide the total by 5.",
    ],
    wrongFeedback:
      "The total is 10 + 12 + 8 + 14 + 16 = 60, and 60 / 5 = 12. Notice the mean, 12, is one of the values here, but it does not have to be - it is a level, not a picked value.",
  },
  {
    n: 4, type: "short",
    question: "Find the median of 4, 7, 10, 13.",
    answer: "8.5", accept: ["8 1/2", "17/2"],
    hints: [
      "There is an even count of values, so there are two middle values.",
      "In order: 4, 7, 10, 13. The two middle values are 7 and 10.",
      "The median is the mean of 7 and 10: (7 + 10) / 2.",
    ],
    wrongFeedback:
      "With 4 values, the median is the mean of the two middle values: (7 + 10) / 2 = 17 / 2 = 8.5. Picking just 7 or just 10 chooses one side of the middle instead of the middle itself.",
  },
  {
    n: 5, type: "mc",
    question: "What is the median of 11, 4, 7, 15, 9?",
    choices: ["7", "9", "11", "15"], answer: "9",
    hints: [
      "Write the values in order before choosing.",
      "In order: 4, 7, 9, 11, 15.",
      "The median is the 3rd value in that ordered list.",
    ],
    wrongFeedback:
      "Ordered, the data are 4, 7, 9, 11, 15, so the middle value is 9. The choice 7 is the middle of the list as written - but the list as written is not in order.",
  },
  {
    n: 6, type: "short",
    question: "Find the mean of 0, 6, 9, 12, 8.",
    answer: "7", accept: ["7 points"],
    hints: [
      "The zero still counts as one of the values - include it in both the total and the count.",
      "The total is 35 and there are 5 values.",
      "Compute 35 / 5.",
    ],
    wrongFeedback:
      "The total is 0 + 6 + 9 + 12 + 8 = 35, and there are 5 values, so the mean is 35 / 5 = 7. Skipping the zero and dividing by 4 would overstate the fair share.",
  },
  {
    n: 7, type: "short",
    question: "Four friends level their stickers so each friend has the same number. Together they have 36 stickers. How many does each friend have after levelling?",
    answer: "9", accept: ["9 stickers"],
    hints: [
      "Levelling is the mean: share the total equally.",
      "Divide the total number of stickers by the number of friends.",
      "Compute 36 / 4.",
    ],
    wrongFeedback:
      "Levelling shares the total equally: 36 / 4 = 9 stickers each. That level value is exactly the mean of the four friends' original counts, whatever they were.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo finds the mean of 5, 10, 15 by adding and then dividing by 2, getting 15. Find Leo's mistake: what is the correct mean?",
    answer: "10", accept: ["10 points"],
    hints: [
      "The divisor in a mean is the count of values. How many values are in this data set?",
      "The total is 30 and there are 3 values.",
      "Compute 30 / 3.",
    ],
    wrongFeedback:
      "A mean divides by the number of values - here 3, not 2: 30 / 3 = 10. Leo's answer, 15, is just the largest value, which no fair sharing of 30 among 3 values could produce.",
  },
  {
    n: 9, type: "short",
    question: "Find the median of 20, 13, 17, 13, 21, 16.",
    answer: "16.5", accept: ["16 1/2", "33/2"],
    hints: [
      "Order the six values first.",
      "In order: 13, 13, 16, 17, 20, 21. The two middle values are the 3rd and 4th.",
      "Take the mean of 16 and 17.",
    ],
    wrongFeedback:
      "Ordered: 13, 13, 16, 17, 20, 21. The two middle values are 16 and 17, and their mean is 33 / 2 = 16.5. A median can fall between two values when the count is even.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the data set 2, 4, 6, 8, 10: (a) find the mean. (b) find the median.",
    answer: "(a) 6 (b) 6", accept: ["6; 6", "(a) 6. (b) 6"],
    hints: [
      "(a) Total first, then divide by 5. (b) The data are already in order - find the middle value.",
      "(a) The total is 30. (b) The 3rd of 5 ordered values is the median.",
      "Both centers come out the same for this balanced data set.",
    ],
    wrongFeedback:
      "(a) The total is 30 and 30 / 5 = 6, so the mean is 6. (b) The middle (3rd) ordered value is 6, so the median is 6. The two centers agree because this data set is symmetric.",
  },
];
