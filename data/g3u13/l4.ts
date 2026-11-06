// Lesson G3U13 L4 - transcribed from curriculum/content/G3U13-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U13L4_GOAL =
  "I can build and read a bar graph with one-to-one correspondence: the axis counts by 1s, and each bar's height is exactly the count for its group.";

export const G3U13L4_VOCAB = [
  { term: "Bar graph", def: "a graph that uses bars to show counts for different groups." },
  { term: "Axis", def: "the line of numbers beside the bars. In this unit the axis counts by 1s: 0, 1, 2, 3, ..." },
  { term: "Bar", def: "one rectangle in the graph. Its height matches a count on the axis." },
  { term: "Title", def: "the words at the top of a graph that tell what the graph shows." },
];

export const G3U13L4_TEACHING = {
  workedExample:
    "Our class asked: \"Which recess activity do students choose most?\" The counts are: Tag 7, Swings 5, Soccer 9, Reading 4. Step 1: Draw the AXIS counting by 1s: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Every step on the axis is exactly 1 student - this is one-to-one correspondence on a bar graph. Step 2: Draw one bar per activity, rising to its count: Tag's bar stops at the line labelled 7; Swings at 5; Soccer at 9; Reading at 4. Step 3: Add the TITLE: \"Recess Activities Students Choose.\" A graph without a title does not say what it shows. Step 4: Check. The tallest bar is Soccer (9) - soccer was chosen most. The bar heights added together are the counts: 7 + 5 + 9 + 4 = 25 students. Say it plainly: to read a bar, travel from its top straight across to the axis. The label it touches is the count.",
  selfExplanation: {
    prompt: "Why does this axis count by 1s instead of by 5s or 10s?",
    choices: [
      "Each step must stand for exactly one student, so every count can be shown exactly",
      "Small bars need small steps on the axis",
    ],
    answer: "Each step must stand for exactly one student, so every count can be shown exactly",
  },
  paired:
    "A fifth activity, Drawing, got 6 students. Describe its bar. -> A bar that stops exactly at the line labelled 6 on the axis",
  faded:
    "\"To read a bar: start at the bar's ___, travel straight across to the ___, and read the ___ it touches.\" -> top; axis; label (number)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 11],
      bars: [
        { label: "Tag", value: 7 },
        { label: "Swings", value: 5 },
        { label: "Soccer", value: 9, tone: "a" },
        { label: "Reading", value: 4 },
      ],
      axisLabels: { y: "students" },
      caption: "Recess Activities Students Choose: the axis counts by 1s, so each bar stops exactly on its count. Soccer's bar is tallest — soccer was chosen most.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 11],
      bars: [
        { label: "Tag", value: 7 },
        { label: "Swings", value: 5 },
        { label: "Soccer", value: 9 },
        { label: "Reading", value: 4 },
        { label: "Drawing", value: 6, tone: "a" },
      ],
      axisLabels: { y: "students" },
      caption: "Drawing's bar stops exactly at the line labelled 6 on the axis — one bar per activity, each rising to its count.",
    } satisfies VisualSpec,
  },
};

export const G3U13L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. On the fruit bar graph, how many students chose grapes?",
    answer: "10", accept: ["10 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Fruit Students Choose for Snack: travel from the Grapes bar's top straight across to the axis and read the label it touches.",
    },
    hints: [
      "Which bar belongs to grapes, and where do you read its count?",
      "The Grapes bar is the tallest one; travel from its top across to the axis.",
      "Its top touches the very top label of the axis, 10.",
    ],
    wrongFeedback: "Travel from the Grapes bar's top straight across to the axis. Read the label it touches.",
  },
  {
    n: 2, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. How many students chose bananas?",
    answer: "6", accept: ["6 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Every bar is read on its own. Find the Bananas bar and read its top against the axis.",
    },
    hints: [
      "Every bar must be read on its own. Which bar is bananas?",
      "The Bananas bar's top sits between the apples (8) and oranges (5) heights.",
      "Its top touches the line labelled 6.",
    ],
    wrongFeedback:
      "Each bar has its own count. Find the Bananas bar and read its top against the axis - do not reuse another bar's number.",
  },
  {
    n: 3, type: "mc",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. The axis on this bar graph counts by:",
    choices: ["2s", "5s", "1s", "10s"],
    answer: "1s",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Read the axis labels in order: 0, 1, 2, 3, … Each step is exactly one student.",
    },
    hints: [
      "Read the axis labels aloud in order. What is each step worth?",
      "The labels go 0, 1, 2, 3, 4 - each label is one more than the last.",
      "A step of exactly one student is counting by the number that names this unit's correspondence: ones.",
    ],
    wrongFeedback: "Read the axis labels in order: 0, 1, 2, 3, ... Each step is one student - that is counting by 1s.",
  },
  {
    n: 4, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. How many more students chose apples than oranges?",
    answer: "3", accept: ["3 more students", "3 more"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Apples: 8. Oranges: 5. \"How many more\" reads two bars, then subtracts.",
    },
    hints: [
      "\"How many more\" - read two bars, then which operation?",
      "Apples: 8. Oranges: 5.",
      "Subtract: 8 - 5.",
    ],
    wrongFeedback: "Read both counts from the axis (apples 8, oranges 5), then subtract.",
  },
  {
    n: 5, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. How many students answered the fruit question in all? Use the bar graph.",
    answer: "29", accept: ["29 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "\"In all\" adds the four bar counts: 8, 6, 10, 5 — the bars hold the same counts a data table would.",
    },
    hints: [
      "\"In all\" - what do you do with the four bar counts?",
      "The counts are 8, 6, 10, 5.",
      "Add in pairs: 8 + 6 = 14 and 10 + 5 = 15, then add the pair totals.",
    ],
    wrongFeedback: "Add the four bar counts. The bars hold the same counts a data table would: 8, 6, 10, 5.",
  },
  {
    n: 6, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. Which fruit was chosen by exactly 5 students?",
    answer: "Oranges", accept: ["oranges"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Turn the question around: find the label 5 first, then the bar that stops exactly on it — the shortest bar.",
    },
    hints: [
      "Turn the question around: find the label 5 first, then the bar that touches it.",
      "One bar stops exactly at 5 - the shortest bar.",
      "Read the fruit name written under the bar that stops at 5.",
    ],
    wrongFeedback: "Find the bar whose top touches the line labelled 5, then read the name under that bar.",
  },
  {
    n: 7, type: "mc",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. A bar's top touches the line labelled 8. What does that mean?",
    choices: [
      "8 students chose that group",
      "The bar has 8 colours",
      "The axis has 8 labels in all",
      "8 groups are on the graph",
    ],
    answer: "8 students chose that group",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "A bar's height is a count of students. The Apples bar's top touches the line labelled 8.",
    },
    hints: [
      "What does a bar's height MEAN in this graph - a count of what?",
      "Every bar counts students who chose that group.",
      "A top on the line labelled 8 means the group's count is 8 of those things.",
    ],
    wrongFeedback: "A bar's height is a count of students. The label its top touches is that group's count.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. Lee looks at the fruit graph and says: \"The apples bar stops between 8 and 9, so 8 and a half students chose apples.\" Explain Lee's two mistakes.",
    answer:
      "First, the apples bar stops exactly ON the line labelled 8 - in a one-to-one bar graph, bars end on a whole-number line. Second, a count of students can never be a half: 8 students chose apples.",
    accept: ["The bar ends exactly on the 8 line, and student counts are whole - 8 students", "8 students chose apples", "The bar ends on 8, and counts are whole"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "The Apples bar stops exactly ON the line labelled 8 — bars in this graph end on whole-number lines, and a count of students can never be a half.",
    },
    hints: [
      "Mistake one: put your finger on the apples bar's top. Is it on a line or between lines? Mistake two: can a student be split in half?",
      "The top is on the line labelled 8 - bars in this graph end exactly on whole-number lines. Counts of students are whole numbers.",
      "So the apples count is the whole number on that line - name it, and name both reasons Lee is wrong.",
    ],
    wrongFeedback:
      "Ask: where exactly does the bar's top land - between lines, or on one? And can half a student answer a survey? Lee is wrong on both.",
  },
  {
    n: 9, type: "short",
    question: "The fruit bar graph, titled \"Fruit Students Choose for Snack\" (axis counting by 1s), has bars stopping at: Apples 8, Bananas 6, Grapes 10, Oranges 5. The class will buy fruit for snack day. Which two fruits should they buy the most of? Use the graph to decide.",
    answer: "Grapes and apples - the two tallest bars (10 and 8 students)", accept: ["Grapes and apples"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      bars: [
        { label: "Apples", value: 8 },
        { label: "Bananas", value: 6 },
        { label: "Grapes", value: 10, tone: "a" },
        { label: "Oranges", value: 5 },
      ],
      axisLabels: { y: "students" },
      caption: "Buy for the counts, not for your own favourite: the two tallest bars are Grapes (10) and Apples (8).",
    },
    hints: [
      "The class buys for everyone, so follow the counts. Which bars matter most?",
      "The two tallest bars are grapes (10) and apples (8).",
      "Name the fruits under the two tallest bars.",
    ],
    wrongFeedback: "Decide with the counts, not with your own favourite. Follow the two tallest bars.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Students voted for a class party game. A bar graph (axis counting by 1s) has bars stopping at: Tag 6, Bingo 11, Relay 7, Simon Says 3. (a) Which game's bar is tallest, and what is its count? (b) How many fewer students chose Simon Says than Bingo?",
    answer: "(a) Bingo, with 11 students. (b) 8 fewer students (11 - 3).",
    accept: ["(a) Bingo (11) (b) 8 fewer", "Bingo; 8", "Bingo, 8"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Tag", value: 6 },
        { label: "Bingo", value: 11, tone: "a" },
        { label: "Relay", value: 7 },
        { label: "Simon Says", value: 3 },
      ],
      axisLabels: { y: "students" },
      caption: "Compare 6, 11, 7, 3 for (a). For (b), \"how many fewer than Bingo\" subtracts Simon Says' count from Bingo's count.",
    },
    hints: [
      "For (a): compare 6, 11, 7, 3. For (b): which two counts does \"fewer than Bingo\" use?",
      "(a) The biggest count is 11. (b) Bingo 11 and Simon Says 3 - subtract the smaller from the bigger.",
      "(a) Name the game with the count of 11. (b) Compute 11 - 3.",
    ],
    wrongFeedback:
      "(a) Compare the four bar counts: 6, 11, 7, 3. (b) \"How many fewer\" means subtract the smaller count from Bingo's count.",
  },
];
