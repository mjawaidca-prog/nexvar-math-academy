// Lesson G3U13 L2 - transcribed from curriculum/content/G3U13-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U13L2_GOAL =
  "I can tell first-hand data from second-hand data: first-hand data is data I collect myself, and second-hand data was collected by someone else.";

export const G3U13L2_VOCAB = [
  { term: "First-hand data", def: "data you collect yourself: you ask the question, you count, you measure." },
  { term: "Second-hand data", def: "data collected by someone else, which you read or use - from a book, a website, or another person's chart." },
  { term: "Source", def: "where the data comes from: your own counting is one source; a website is another." },
  { term: "Survey", def: "a way of collecting data by asking many people the same question." },
];

export const G3U13L2_TEACHING = {
  workedExample:
    "Our class asks: \"How do students get to school?\" We ask every student and write down each answer ourselves. The counts are: Bus 11, Walk 9, Car 6, Bike 2. This is FIRST-HAND data: we asked, we counted, we recorded. Nobody collected it for us. In all, 11 + 9 + 6 + 2 = 28 students answered. Most students ride the bus (11); fewest ride a bike (2). Say it plainly: if YOUR hands did the collecting - asking, counting, measuring - the data is first-hand.",
  selfExplanation: {
    prompt: "Why is the get-to-school data first-hand?",
    choices: [
      "Our class asked the students and counted the answers ourselves",
      "The survey asked many students",
    ],
    answer: "Our class asked the students and counted the answers ourselves",
  },
  paired:
    "You count how many cars pass your classroom window in one minute. First-hand or second-hand? -> First-hand - you did the counting yourself",
  faded:
    "\"Data is first-hand when ___ collects it. Data collected by ___ is second-hand.\" -> you (yourself); someone else",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Bus", value: 11, tone: "a" },
        { label: "Walk", value: 9 },
        { label: "Car", value: 6 },
        { label: "Bike", value: 2 },
      ],
      axisLabels: { y: "students" },
      caption: "Our class asked and counted ourselves, so this data is first-hand: most students ride the bus (11) and fewest ride a bike (2) — 28 students in all.",
    } satisfies VisualSpec,
  },
};

export const G3U13L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Your class asks every student their favourite season and writes down each answer. Is this first-hand or second-hand data?",
    answer: "First-hand data", accept: ["First-hand"],
    hints: [
      "Who asked the question and wrote down the answers?",
      "The class did the asking and the recording themselves.",
      "Data you collect yourself has a name - it is the \"first\" kind.",
    ],
    wrongFeedback: "Ask who did the collecting. Your class asked and recorded - that makes it first-hand.",
  },
  {
    n: 2, type: "short",
    question: "A class survey counts: Bus 12, Walk 8, Car 7, Bike 3. How many students walk to school?",
    answer: "8", accept: ["8 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Bus", value: 12, tone: "a" },
        { label: "Walk", value: 8 },
        { label: "Car", value: 7 },
        { label: "Bike", value: 3 },
      ],
      axisLabels: { y: "students" },
      caption: "Read across to the Walk bar: its height is the number of students who walk to school.",
    },
    hints: [
      "Which list holds the get-to-school counts?",
      "Read across the list to the word \"Walk\" and take its number.",
      "Walk's count is the number paired with Walk in the survey list.",
    ],
    wrongFeedback: "Find \"Walk\" in the list and read its count.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is SECOND-HAND data?",
    choices: [
      "You count the cars that pass your school",
      "You read on a website how many cars pass each day",
      "You ask your class a question",
      "You measure your desk with a ruler",
    ],
    answer: "You read on a website how many cars pass each day",
    hints: [
      "In which option is the collecting already done by somebody else?",
      "A, C and D all have YOU counting, asking, or measuring.",
      "The website option is the one where someone else collected the numbers first.",
    ],
    wrongFeedback: "In A, C and D, YOU do the collecting. Second-hand data was collected by someone else before you used it.",
  },
  {
    n: 4, type: "short",
    question: "Using the survey counts (Bus 12, Walk 8, Car 7, Bike 3), how many more students ride the bus than ride a bike?",
    answer: "9", accept: ["9 more students", "9 more"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Bus", value: 12, tone: "a" },
        { label: "Walk", value: 8 },
        { label: "Car", value: 7 },
        { label: "Bike", value: 3 },
      ],
      axisLabels: { y: "students" },
      caption: "Bus: 12. Bike: 3. \"How many more\" compares the two bars by subtracting.",
    },
    hints: [
      "\"How many more\" - find the two counts, then which operation?",
      "Bus: 12. Bike: 3.",
      "Subtract the smaller from the larger: 12 - 3.",
    ],
    wrongFeedback: "Find both counts (bus 12, bike 3), then subtract: \"how many more\" means compare by subtracting.",
  },
  {
    n: 5, type: "short",
    question: "A website says the library had 14 visitors on Monday and 11 on Tuesday. Is this first-hand or second-hand data for you, and how many visitors were there in all?",
    answer: "Second-hand data; 25 visitors in all", accept: ["Second-hand; 25", "Second-hand data, 25 visitors"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 16],
      bars: [
        { label: "Monday", value: 14, tone: "a" },
        { label: "Tuesday", value: 11 },
      ],
      axisLabels: { y: "visitors" },
      caption: "The website collected these counts, not you — that makes them second-hand data. \"In all\" adds the two days.",
    },
    hints: [
      "Part 1: who counted the library visitors - you, or the website? Part 2: which operation does \"in all\" ask for?",
      "The website published counts it collected. Monday 14, Tuesday 11.",
      "Add the two days: 14 + 11.",
    ],
    wrongFeedback: "The website collected the counts, not you - that decides the kind. \"In all\" means add Monday + Tuesday.",
  },
  {
    n: 6, type: "short",
    question: "A website lists rainy days: September 6, October 9, November 4. Which month had the most rainy days?",
    answer: "October", accept: ["October (9 rainy days)", "October, 9 rainy days"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 11],
      bars: [
        { label: "September", value: 6 },
        { label: "October", value: 9, tone: "a" },
        { label: "November", value: 4 },
      ],
      axisLabels: { y: "rainy days" },
      caption: "Three counts to compare: 6, 9, 4. The tallest bar names the month with the most rainy days.",
    },
    hints: [
      "You need the biggest of three counts: 6, 9, 4.",
      "The biggest count is 9. Which month is paired with 9?",
      "Read the month name written beside the count of 9.",
    ],
    wrongFeedback: "Compare the three counts: 6, 9, 4. The biggest count names the month.",
  },
  {
    n: 7, type: "mc",
    question: "Why might a class use second-hand data?",
    choices: [
      "Some data is too far away or too big to collect yourself, like weather in another city",
      "It is more accurate than first-hand data",
      "It was collected more carefully",
    ],
    answer: "Some data is too far away or too big to collect yourself, like weather in another city",
    hints: [
      "Think of data you could never collect yourself - like last year's weather far away. Where would you get it?",
      "Second-hand data exists because some collecting is too far, too big, or in the past.",
      "Pick the option that gives that reason.",
    ],
    wrongFeedback:
      "Second-hand data is for when collecting it yourself is impossible or impractical - not because first-hand data is banned, and never \"because it is wrong.\"",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia says: \"The chart in this book is first-hand data, because I am reading it myself.\" Explain Nia's mistake.",
    answer:
      "The data is second-hand: someone else collected it and put it in the book. Reading data is not collecting it. First-hand means YOU ask, count, or measure it yourself.",
    accept: ["Someone else collected the book's data; reading is not collecting", "It is second-hand data", "She did not collect it herself"],
    hints: [
      "Nia read the chart. Did she collect the numbers in it?",
      "The book's data was collected by the people who made the book. Reading is using; collecting is gathering.",
      "Because someone else collected it, the chart's data is the \"second\" kind - no matter who reads it.",
    ],
    wrongFeedback:
      "Separate the two jobs: collecting and reading. Which job did Nia do? Which job did the book's makers do?",
  },
  {
    n: 9, type: "mc",
    question: "Your class wants to know how many students in the whole school ride the bus. Which pair of methods is right?",
    choices: [
      "First-hand: count students getting off the buses ourselves. Second-hand: use the school office's bus list.",
      "First-hand: use the school office's bus list. Second-hand: count students getting off the buses ourselves.",
      "First-hand: read the office's bus list myself. Second-hand: ask each class the question ourselves.",
      "First-hand: read on a website how many students ride buses. Second-hand: use the school office's bus list.",
    ],
    answer: "First-hand: count students getting off the buses ourselves. Second-hand: use the school office's bus list.",
    hints: [
      "For first-hand: picture your class doing the work. For second-hand: picture a record that already exists.",
      "Counting bus riders or asking classes = your class collects. The office bus list = already collected by the school.",
      "Write one method for each kind, and check each against \"who collects?\"",
    ],
    wrongFeedback:
      "For first-hand, YOUR class must do the asking or counting. For second-hand, name a ready-made record made by someone else.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sort these three sources. (1) You ask your classmates their favourite colour. (2) A book lists the tallest mountains. (3) You count red cars on your street. Which are first-hand, and which is second-hand?",
    answer: "(1) First-hand, (2) Second-hand, (3) First-hand",
    accept: ["First-hand, Second-hand, First-hand", "(1) first-hand (2) second-hand (3) first-hand"],
    hints: [
      "Go source by source: who collected (1)? (2)? (3)?",
      "(1) You collected. (2) The book's authors collected. (3) You collected.",
      "Two sources share the same collector - you - and one is different. Group them by the collector.",
    ],
    wrongFeedback:
      "Check each source with the same question: who collected it - me, or someone else? Sources 1 and 3 have the same collector: you.",
  },
];
