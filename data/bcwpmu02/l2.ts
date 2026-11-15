// Lesson BCWPMU02 L2 - BC Workplace Mathematics 10 "create, interpret, and critique graphs"
import type { PracticeItem } from "../u04";
import type { BCWPMU02LessonData } from "./index";

export const BCWPMU02L2_GOAL =
  "I can read histograms, circle graphs, and infographics, and critique graphs that mislead — checking totals, scales, and how pictures are drawn.";

export const BCWPMU02L2_VOCAB = [
  { term: "Histogram", def: "a graph for grouped data: bars stand for equal ranges (bins) of values, and the bars touch each other." },
  { term: "Circle graph", def: "a circle divided into slices showing parts of a whole as percents. The percents must total exactly 100%." },
  { term: "Infographic", def: "a graphic that uses pictures or icons to show data. It misleads when icons grow in both height and width, because the AREA then grows faster than the data." },
  { term: "Truncated axis", def: "a value axis that does not start at 0. It makes differences look bigger than they really are." },
];

export const BCWPMU02L2_TEACHING: BCWPMU02LessonData["teaching"] = {
  workedExample:
    "A gym poster says membership doubled in a year, and shows two money-bag icons: the second bag is twice as tall AND twice as wide as the first. Is the picture fair? Step 1 (what the data say): membership grew by a factor of 2. Step 2 (what the picture says): doubling both the height and the width multiplies the AREA by 2 x 2 = 4 — the second bag looks FOUR times as big, not twice. Step 3 (the verdict): the infographic exaggerates the growth; a fair picture would grow the bag in height only, or use a bar graph with an axis starting at 0. Two more checks belong in every graph critique: circle-graph percents must total exactly 100%, and an axis that starts above 0 (truncated) stretches differences.",
  selfExplanation: {
    prompt: "Why does doubling an icon's height and width mislead, when the data only doubled?",
    choices: [
      "Because the area grows 4 times, so the picture claims more growth than the data show",
      "Because icons are never allowed in graphs",
      "Because taller icons are harder to read",
    ],
    answer: "Because the area grows 4 times, so the picture claims more growth than the data show",
  },
  paired: "A circle graph shows Food 45%, Rent 30%, Fun 15%, and Transport. What percent is Transport? -> 100 - (45 + 30 + 15) = 10%",
  faded: "\"A graph's vertical axis starts at 90 instead of 0. This is called a ___ axis, and it makes differences look ___ than they are.\" -> truncated; bigger",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 2],
      yRange: [0, 120],
      bars: [
        { label: "Last year", value: 50 },
        { label: "This year", value: 100, tone: "a" },
      ],
      axisLabels: { y: "members" },
      caption: "The honest version of the gym data: bars from 0 show membership truly doubling, 50 to 100.",
    },
  },
};

export const BCWPMU02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A histogram groups data into:",
    choices: ["Alphabetical order", "Equal ranges (bins) with touching bars", "Slices of a circle", "Icons in rows"], answer: "Equal ranges (bins) with touching bars",
    hints: [
      "Think of the definition: a histogram is built for grouped, numerical data.",
      "The bars of a histogram touch, and each bar covers a range of values.",
      "Equal ranges with touching bars is the histogram's structure.",
    ],
    wrongFeedback: "A histogram shows how many values fall in each equal range (bin), drawn with touching bars. Slices belong to circle graphs and icons to pictographs/infographics.",
  },
  {
    n: 2, type: "short",
    question: "A circle graph of a household budget shows Food 40%, Rent 35%, and Fun 15%, plus a slice for Savings. What percent is Savings?",
    answer: "10%", accept: ["10", "10 percent"],
    hints: [
      "Circle-graph percents must total exactly 100%.",
      "Add the three known slices: 40 + 35 + 15 = 90.",
      "100 - 90 = 10%.",
    ],
    wrongFeedback: "The slices must total 100%: 100 - (40 + 35 + 15) = 100 - 90 = 10% for Savings.",
  },
  {
    n: 3, type: "mc",
    question: "A graph's value axis starts at 90 instead of 0. What is the effect?",
    choices: ["Differences look smaller than they are", "The graph becomes more accurate", "Differences look bigger than they are", "Nothing changes"], answer: "Differences look bigger than they are",
    hints: [
      "An axis that does not start at 0 is called truncated.",
      "Cutting off the bottom stretches the visible part of each bar.",
      "Truncated axes exaggerate differences.",
    ],
    wrongFeedback: "A truncated axis (starting at 90) cuts away most of each bar's length, so the remaining differences look much bigger than they really are.",
  },
  {
    n: 4, type: "short",
    question: "A circle graph's slices are labelled 45%, 30%, and 20%, and those are all the slices. What is wrong with the graph?",
    answer: "The percents total only 95%, not 100%", accept: ["they add to 95%, not 100%", "percents must total 100%"],
    hints: [
      "Add the slice percents and compare with what a whole circle must be.",
      "45 + 30 + 20 = 95.",
      "A whole is 100% — 5% is missing.",
    ],
    wrongFeedback: "Circle-graph percents must total exactly 100%. These total 45 + 30 + 20 = 95%, so 5% of the whole is missing or mislabelled.",
  },
  {
    n: 5, type: "mc",
    question: "Which of these is NOT a problem in a graph?",
    choices: ["The value axis starts at 0", "The graph has no title", "Icons grow in both height and width, so their area misleads", "Circle-graph percents total 110%"], answer: "The value axis starts at 0",
    hints: [
      "Three choices are genuine faults a critique should catch. One is good practice.",
      "Missing titles, area-distorting icons, and percents over 100% are all faults.",
      "An axis starting at 0 is correct practice, not a problem.",
    ],
    wrongFeedback: "Starting the axis at 0 is honest graphing. The faults are the missing title, icons whose area grows faster than the data, and percents totalling 110% instead of 100%.",
  },
  {
    n: 6, type: "short",
    question: "An infographic about bike sales uses a key: each bike icon stands for 10 bikes. A row shows 5 icons. How many bikes does the row stand for?",
    answer: "50 bikes", accept: ["50"],
    hints: [
      "Multiply the number of icons by the key's value.",
      "5 icons x 10 bikes each.",
      "5 x 10 = 50 bikes.",
    ],
    wrongFeedback: "Use the key: 5 icons x 10 bikes per icon = 50 bikes.",
  },
  {
    n: 7, type: "mc",
    question: "Which graph is the best choice for showing how many employees fall in each age range (20-29, 30-39, 40-49, 50-59)?",
    choices: ["A circle graph", "A histogram", "An infographic with icons", "A line graph"], answer: "A histogram",
    hints: [
      "The data are counts inside equal numerical ranges.",
      "Histograms are built exactly for counts in equal ranges (bins).",
      "Age ranges with counts = a histogram.",
    ],
    wrongFeedback: "Counts within equal numerical ranges are a histogram's job. A circle graph shows parts of a whole, and a line graph shows change over time.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "An advertisement shows a money bag twice as tall and twice as wide as another and says: \"Our sales doubled, and this picture proves it fairly.\" Find the flaw in the picture.",
    answer: "The bag's area is 4 times as big, so the picture exaggerates the doubling", accept: ["area is 4x, not 2x", "Doubling height and width multiplies area by 4, which exaggerates sales that only doubled"],
    hints: [
      "The data doubled. By what factor did the PICTURE grow?",
      "Area scales by height factor x width factor: 2 x 2.",
      "The area grew 4 times — the picture claims double the real growth.",
    ],
    wrongFeedback: "Doubling both height and width multiplies the area by 2 x 2 = 4. Sales doubled (x2), but the picture looks four times as big — it exaggerates.",
  },
  {
    n: 9, type: "short",
    question: "A bar graph comparing two stores has no numbers or labels on its value axis. Can you read the exact sales values from it? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: [
      "Exact values need a scale to read against.",
      "Without axis numbers, you can compare bar heights roughly but read nothing exactly.",
      "No — there is no scale.",
    ],
    wrongFeedback: "No. Without a labelled scale on the value axis, exact values cannot be read at all — only rough comparisons of height.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What must the percents in a circle graph total? (b) True or false: in a histogram, the bars touch each other.",
    answer: "(a) 100% (b) True", accept: ["100%; true", "(a) 100 (b) true"],
    hints: [
      "For (a): a circle graph shows parts of one whole. For (b): recall the histogram definition.",
      "(a) One whole, as a percent. (b) The bins are consecutive ranges with no gaps.",
      "(a) 100%. (b) True — histogram bars touch.",
    ],
    wrongFeedback: "Part (a): circle-graph percents must total exactly 100% — the whole circle. Part (b): true — histogram bars touch because the ranges are consecutive.",
  },
];
