// Lesson BCG6U02 L2 - BC G6 "line graphs" (creating)
import type { PracticeItem } from "../u04";
import type { BCG6U02LessonData } from "./index";

export const BCG6U02L2_GOAL =
  "I can create a line graph from a table of values: choose a scale that fits the data, plot points in (x, y) order, join them in x order, and add a title and axis labels.";

export const BCG6U02L2_VOCAB = [
  { term: "Table of values", def: "data organized in rows: each x-value with its matching y-value, ready to plot." },
  { term: "Coordinates", def: "a pair (x, y) that locates one point: across first (x), then up (y)." },
  { term: "Scale", def: "the equal steps on an axis. The scale must reach at least as high as the biggest value in the data." },
  { term: "Plot", def: "to mark a point on the graph at its coordinates." },
];

const SEEDLING_GRAPH = {
  kind: "graph" as const,
  xRange: [0, 5] as [number, number],
  yRange: [0, 8] as [number, number],
  xStep: 1,
  yStep: 1,
  axisLabels: { x: "Day", y: "Height (cm)" },
  lines: [
    { p1: [1, 1] as [number, number], p2: [2, 2] as [number, number], tone: "a" as const },
    { p1: [2, 2] as [number, number], p2: [3, 4] as [number, number], tone: "a" as const },
    { p1: [3, 4] as [number, number], p2: [4, 6] as [number, number], tone: "a" as const },
  ],
  points: [
    { at: [1, 1] as [number, number], label: "(1, 1)" },
    { at: [2, 2] as [number, number], label: "(2, 2)" },
    { at: [3, 4] as [number, number], label: "(3, 4)" },
    { at: [4, 6] as [number, number], label: "(4, 6)" },
  ],
  caption: "Seedling Height Over 4 Days: (1, 1), (2, 2), (3, 4), (4, 6), joined in x order.",
};

export const BCG6U02L2_TEACHING: BCG6U02LessonData["teaching"] = {
  workedExample:
    "Build a line graph from this table of values - a seedling's height: Day 1: 1 cm, Day 2: 2 cm, Day 3: 4 cm, Day 4: 6 cm. Step 1 (choose the scale): the biggest value is 6, so the y-axis runs 0 to 6 or a little beyond, in equal steps of 1. A scale that stops at 4 would cut off data; a scale to 100 would squash it. Step 2 (plot the points): each row becomes coordinates (day, height): (1, 1), (2, 2), (3, 4), (4, 6). Always across first (x), then up (y). Step 3 (join in x order): connect (1, 1) to (2, 2) to (3, 4) to (4, 6) - in the order the days come, never tallest-to-shortest. Step 4 (finish): title \"Seedling Height Over 4 Days\", x-axis labelled \"Day\", y-axis labelled \"Height (cm)\".",
  selfExplanation: {
    prompt: "We write the point for Day 3 as (3, 4) because...",
    choices: [
      "4 is bigger than 3",
      "The first number is always the x-value (the day) and the second is the y-value (the height)",
      "Coordinates are always written with the day last, because time is measured going up the side of every graph ever made",
    ],
    answer: "The first number is always the x-value (the day) and the second is the y-value (the height)",
  },
  paired:
    "The seedling is measured once more: Day 5, height 7 cm. What are the coordinates of the new point, and which point does it join from? -> (5, 7); it joins from (4, 6), the Day 4 point, because points connect in x order.",
  faded:
    "\"To plot the point (2, 9): start at 0, move across to 2 first, then move up to ___\" -> 9",
  visuals: {
    workedExample: SEEDLING_GRAPH,
  },
};

export const BCG6U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Your data runs from 0 to 48 over 5 days. Which y-axis scale fits the data best?",
    choices: ["0 to 20, by 5s", "0 to 50, by 5s", "0 to 500, by 100s", "0 to 10, by 1s"], answer: "0 to 50, by 5s",
    hints: [
      "The scale must reach at least the biggest value, 48.",
      "Scales to 20 or 10 cut data off. A scale to 500 fits, but squeezes the data into the bottom corner.",
      "Pick the scale that just covers 48 with even steps.",
    ],
    wrongFeedback:
      "The axis must reach at least 48. Going to 50 by 5s covers the data with room to read it; 20 and 10 cut values off, and 500 by 100s wastes the graph and hides the changes.",
  },
  {
    n: 2, type: "short",
    question: "A table shows a seedling's height: Day 1: 1 cm, Day 2: 2 cm, Day 3: 4 cm. When you plot Day 3, what are the coordinates?",
    answer: "(3, 4)", accept: ["(3,4)", "3, 4"],
    hints: [
      "Coordinates are written (x, y): the day is x, the height is y.",
      "Day 3 pairs with height 4.",
      "Write the pair with the day first.",
    ],
    wrongFeedback:
      "Coordinates are always (x, y) - across first, then up. Day 3 with height 4 cm is the point (3, 4), not (4, 3).",
  },
  {
    n: 3, type: "mc",
    question: "Which list has everything a finished line graph needs?",
    choices: ["Points only, nothing else", "A title, labelled axes, a scale that fits, and points joined in order", "A picture of the experiment", "Points joined in any order you like"], answer: "A title, labelled axes, a scale that fits, and points joined in order",
    hints: [
      "A reader who never saw your data must be able to read the graph alone.",
      "Without labels and a scale, the points say nothing. Joining out of order scrambles the story.",
      "Pick the list that makes the graph readable and correct.",
    ],
    wrongFeedback:
      "A finished line graph needs a title, labelled axes, a scale that fits the data, and points joined in x order. Points alone are unreadable, a picture adds no data, and joining in any order destroys the change-over-time story.",
  },
  {
    n: 4, type: "short",
    question: "You are joining points in x order: (1, 5), (2, 9), (3, 7). You have just plotted (2, 9). Which point do you connect to next?",
    answer: "(3, 7)", accept: ["(3,7)", "3, 7"],
    hints: [
      "Points join in the order of their x-values, not their heights.",
      "After x = 2 comes the next x-value in the list.",
      "The next x is 3 - find its point.",
    ],
    wrongFeedback:
      "Joining follows the x-values in order: after (2, 9) comes the point with the next x, which is (3, 7) - even though 7 is lower than 9. Height order is not the joining order.",
  },
  {
    n: 5, type: "short",
    question: "Your data's biggest value is 48. Your y-axis goes up by 5s: 0, 5, 10, ... What is the first marked axis value that fits all the data?",
    answer: "50", accept: ["50"],
    hints: [
      "The axis must reach at least 48, using steps of 5.",
      "Count by 5s past 48: 45 is too low; what comes next?",
      "The first multiple of 5 that is 48 or more.",
    ],
    wrongFeedback:
      "Counting by 5s: 45 is below the biggest value 48, so it would cut the top point off. The next mark, 50, is the first one that fits all the data.",
  },
  {
    n: 6, type: "mc",
    question: "Which data is best shown with a line graph?",
    choices: ["The class's favourite colours", "How many pets each student has", "The temperature at each hour of one day", "The names of the months"], answer: "The temperature at each hour of one day",
    hints: [
      "Line graphs show how a value changes over time.",
      "Favourite colours and pet counts are categories, not changes over time.",
      "Pick the data measured again and again as time passes.",
    ],
    wrongFeedback:
      "A line graph's job is change over time. Temperature measured every hour changes as time passes, so it belongs on a line graph. Favourite colours and pet counts are one-time categories - a bar graph or pictograph fits those.",
  },
  {
    n: 7, type: "short",
    question: "A table of values shows pages read: Week 1: 12, Week 2: 18, Week 3: 15, Week 4: 21. When you plot Week 3, what y-value goes with it?",
    answer: "15", accept: ["15 pages"],
    hints: [
      "Find Week 3's row in the table and read across to its value.",
      "Week 3 pairs with the third value in the list.",
      "The values are 12, 18, 15, 21 - take the third.",
    ],
    wrongFeedback:
      "Read the Week 3 row: it pairs with 15 pages. The values 18 and 21 belong to Weeks 2 and 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen wanted to plot the point (2, 6), but he moved up 2 and across 6 instead of across 2 and up 6. What point did Owen actually plot? Write it as coordinates.",
    answer: "(6, 2)", accept: ["(6,2)", "6, 2"],
    hints: [
      "Coordinates are (across, up). Owen's moves give across = 6 and up = 2.",
      "He swapped the two numbers of the point he wanted.",
      "Write the swapped pair as (x, y).",
    ],
    wrongFeedback:
      "Owen swapped the coordinates: he went across 6 and up 2, which marks the point (6, 2) - a different point from (2, 6). In (x, y), the across move always comes first.",
  },
  {
    n: 9, type: "mc",
    question: "Which is NOT needed on a line graph?",
    choices: ["A title", "Axis labels", "A scale that fits the data", "A photograph of the person who collected the data"], answer: "A photograph of the person who collected the data",
    hints: [
      "Three of these help a reader understand the data. One is decoration.",
      "Titles, labels and scales carry information about the data itself.",
      "Pick the item that tells the reader nothing about the values.",
    ],
    wrongFeedback:
      "A photograph of the data collector adds no information about the data. A title, axis labels and a fitting scale are all required for a reader to interpret the graph correctly.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) To plot the point for Day 4 with a value of 12, what are the coordinates? (b) A data set has values 3, 7, 5, 9. If your axis step is 2, must the axis reach 9 or 10?",
    answer: "(a) (4, 12) (b) 10", accept: ["(4,12); 10", "(a) (4, 12). (b) 10 - the axis must reach at least 9, and with steps of 2 the marks land on even numbers, so it must go to 10."],
    hints: [
      "For (a): coordinates are (day, value). For (b): the axis must reach at least the biggest value, using only the step marks.",
      "(a) Day 4 is x, 12 is y. (b) Counting by 2s: 8 is below 9 - what is the next mark?",
      "Write both answers: (a) the coordinate pair; (b) the first step mark that is 9 or more.",
    ],
    wrongFeedback:
      "Part (a): Day 4 across, value 12 up - the point is (4, 12). Part (b): the axis must reach at least the biggest value, 9, and steps of 2 land on 8 then 10, so the axis must reach 10.",
  },
];
