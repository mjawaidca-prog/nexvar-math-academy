// Lesson G3U13 L3 - transcribed from curriculum/content/G3U13-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U13L3_GOAL =
  "I can build and read a dot plot: I put one dot above a number for each answer with that value, and each dot stands for exactly one student.";

export const G3U13L3_VOCAB = [
  { term: "Dot plot", def: "a graph with a number line. One dot is placed above a number for each answer with that value." },
  { term: "Value", def: "the number an answer has, like 0, 1, 2 or 3 pets." },
  { term: "Stack", def: "the dots piled above one number. The stack's height is how many answers have that value." },
  { term: "One-to-one correspondence", def: "each dot matches exactly one answer. One dot, one student - never more, never less." },
];

export const G3U13L3_TEACHING = {
  workedExample:
    "Our class asks: \"How many pets does each student have?\" Ten students answer, in this order: 0, 1, 1, 2, 0, 1, 3, 1, 2, 1. Step 1: Draw a number line with 0, 1, 2, 3. Step 2: Place one dot for EACH answer, above its value. Count the answers for each value: 0 appears 2 times, 1 appears 5 times, 2 appears 2 times, 3 appears 1 time. Step 3: The finished dot plot has stacks: above 0 - 2 dots; above 1 - 5 dots; above 2 - 2 dots; above 3 - 1 dot. Step 4: Check. Total dots: 2 + 5 + 2 + 1 = 10 - one for each of the 10 students. Say it plainly: one answer, one dot. If the dots do not total the number of students, a dot is missing or doubled.",
  selfExplanation: {
    prompt: "Why does the value 1 get five dots?",
    choices: [
      "Five students gave the answer 1, and each answer earns exactly one dot",
      "The stack in the middle always gets the most dots",
    ],
    answer: "Five students gave the answer 1, and each answer earns exactly one dot",
  },
  paired:
    "Three more students answer: 2, 0, 1. Where does each new dot go? -> Above 2, above 0, and above 1 - one dot per answer, above its own value",
  faded:
    "\"In a dot plot, each dot stands for exactly ___ answer. This is called ___ correspondence.\" -> one; one-to-one",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 2 },
        { value: 1, count: 5 },
        { value: 2, count: 2 },
        { value: 3, count: 1 },
      ],
      axisLabel: "Number of pets",
      caption: "The finished dot plot: above 0 — 2 dots; above 1 — 5 dots; above 2 — 2 dots; above 3 — 1 dot. One answer, one dot: 2 + 5 + 2 + 1 = 10 dots for 10 students.",
    } satisfies VisualSpec,
  },
};

export const G3U13L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. On the siblings dot plot, how many dots are in the stack above 1?",
    answer: "4 dots", accept: ["4"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "The siblings dot plot: each stack's height is its student count. Find the stack above 1 sibling and read its height.",
    },
    hints: [
      "Which stack does the question point at - the whole graph, or one number?",
      "Stand above the number 1 and read its stack height from the description.",
      "The stack above 1 is the second stack listed; its height is its dot count.",
    ],
    wrongFeedback: "Look at the stack above the number 1 only. Its height is the count.",
  },
  {
    n: 2, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. How many students have exactly 2 siblings?",
    answer: "3 students", accept: ["3"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "Each dot is one student, so a stack's height is its student count. Find the stack above 2 siblings.",
    },
    hints: [
      "Students with exactly 2 siblings live in one stack. Which one?",
      "Find \"above 2\" in the dot plot description and read its dots.",
      "Each dot is one student, so that stack's height is the number of students.",
    ],
    wrongFeedback: "Each dot is one student. Count the dots stacked above 2 - that stack, and no other.",
  },
  {
    n: 3, type: "mc",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. On this dot plot, each dot stands for:",
    choices: ["2 students", "1 student", "5 students", "10 students"],
    answer: "1 student",
    hints: [
      "How many students does it take to earn one dot in this graph?",
      "In Chunk A, 10 students made exactly 10 dots.",
      "The match is one dot for one student - choose the option that says exactly that.",
    ],
    wrongFeedback: "This is one-to-one correspondence: one dot matches exactly one student's answer.",
  },
  {
    n: 4, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. How many students answered the siblings question in all?",
    answer: "12", accept: ["12 students"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "\"In all\" adds the four stack heights: 3, 4, 3, 2 — every dot is one student, so total dots = total students.",
    },
    hints: [
      "\"In all\" - what do you do with the four stack heights?",
      "The heights are 3, 4, 3, 2.",
      "Add them in pairs: 3 + 4 = 7 and 3 + 2 = 5, then add the pair totals.",
    ],
    wrongFeedback: "Add the four stack heights: every dot is one student, so total dots = total students.",
  },
  {
    n: 5, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. How many students have MORE than 1 sibling? Use the dot plot.",
    answer: "5", accept: ["5 students"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "\"More than 1 sibling\" means only the values 2 and 3. Add those two stacks only.",
    },
    hints: [
      "Which values are \"more than 1\"? Cross out 0 and 1 in your mind.",
      "Only the stacks above 2 (3 dots) and above 3 (2 dots) count.",
      "Add those two stacks.",
    ],
    wrongFeedback: "\"More than 1\" means the values 2 and 3. Add those two stacks only: above 2 and above 3.",
  },
  {
    n: 6, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. Which number of siblings has the tallest stack?",
    answer: "1 sibling", accept: ["1"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "Tallest stack is a height contest among 3, 4, 3, 2. The biggest height sits above its value.",
    },
    hints: [
      "\"Tallest stack\" is a height contest among 3, 4, 3, 2.",
      "The biggest height is 4.",
      "Read the value written under the stack of height 4.",
    ],
    wrongFeedback: "Compare the stack heights: 3, 4, 3, 2. The tallest stack sits above its value.",
  },
  {
    n: 7, type: "mc",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. A new student joins and says she has 0 siblings. What happens on the dot plot?",
    choices: [
      "A dot goes above 3",
      "A dot goes above 0, and that stack becomes 4 dots",
      "She gets no dot",
      "Every stack grows by one dot",
    ],
    answer: "A dot goes above 0, and that stack becomes 4 dots",
    hints: [
      "The new student gives one new answer. How many new dots does one answer make, and where?",
      "One answer = one dot, placed above her value, which is 0. The stack above 0 now has 3 + 1 dots.",
      "Choose the option that adds one dot above 0.",
    ],
    wrongFeedback: "Her answer is a value like any other: one new answer, one new dot, above her value - 0.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. Rae counts all the dots on the siblings dot plot. She says: \"12 students have 3 siblings.\" Explain Rae's mistake and give the right number.",
    answer:
      "12 is the TOTAL number of dots - all students together. The students with 3 siblings are only the stack above 3, which has 2 dots. So 2 students have 3 siblings.",
    accept: ["12 is the total; only the stack above 3 counts - 2 students", "Only 2 students have 3 siblings", "2 students", "2", "Only 2 students"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "Rae counted ALL the dots: 12 is every student together. \"Have 3 siblings\" is answered by ONE stack — the one above 3.",
    },
    hints: [
      "Rae's 12 came from counting ALL the dots. What question does that total answer?",
      "\"How many students have 3 siblings?\" is answered by ONE stack - the stack above 3.",
      "That stack's height is 2 dots, so the right number of students is the height of that stack.",
    ],
    wrongFeedback:
      "Rae mixed up two different counts. Ask: what does the whole-graph total count, and what does one stack count?",
  },
  {
    n: 9, type: "short",
    question: "The siblings dot plot has: above 0 - 3 dots; above 1 - 4 dots; above 2 - 3 dots; above 3 - 2 dots. Did more students have 0 siblings or 2 siblings? Use the dot plot to answer.",
    answer: "The same number - 3 students each", accept: ["The same - 3 each", "Tie - 3 students each"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 4 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of siblings",
      caption: "Compare the two stacks named: above 0 and above 2. Equal heights mean the same number of students.",
    },
    hints: [
      "Find the two stacks the question names: above 0 and above 2.",
      "Above 0: 3 dots. Above 2: 3 dots.",
      "Compare the two heights - when heights are equal, the answer is \"the same,\" and both counts prove it.",
    ],
    wrongFeedback: "Compare the two stacks named: above 0 and above 2. Equal stacks mean a tie - say so, with both counts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Eight students tell how many books they read: 1, 2, 1, 3, 2, 1, 2, 4. (a) On a dot plot of this data, how many dots go above 2? (b) How many students read exactly 1 book?",
    answer: "(a) 3 dots. (b) 3 students.",
    accept: ["3 dots; 3 students", "3; 3", "3, 3"],
    visual: {
      kind: "dotPlot",
      min: 1, max: 4,
      stacks: [
        { value: 1, count: 3 },
        { value: 2, count: 3 },
        { value: 3, count: 1 },
        { value: 4, count: 1 },
      ],
      axisLabel: "Number of books",
      caption: "Tallied from the list 1, 2, 1, 3, 2, 1, 2, 4: each value's appearances become its dots. Count the 2s for (a) and the 1s for (b).",
    },
    hints: [
      "Work from the list, one value at a time. Tally the 2s first.",
      "The list is 1, 2, 1, 3, 2, 1, 2, 4: the value 2 appears three times; the value 1 also appears three times.",
      "Appearances become dots: the count of 2s is the answer to (a), and the count of 1s is the answer to (b).",
    ],
    wrongFeedback:
      "(a) Count how many times 2 appears in the list - each appearance is one dot. (b) Do the same for 1. The list, not the old graph, is the data here.",
  },
];
