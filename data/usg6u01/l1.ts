// Lesson USG6U01 L1 - US G6 6.NS.A.1 interpreting quotients of fractions
import type { PracticeItem } from "../u04";
import type { USG6U01LessonData } from "./index";

export const USG6U01L1_GOAL =
  "I can interpret a fraction division as a measurement question - how many groups of the divisor fit in the dividend - and show it with bar models and number lines.";

export const USG6U01L1_VOCAB = [
  { term: "Quotient", def: "the result of a division." },
  { term: "Dividend", def: "the amount you start with and split or measure, like the 6 in 6 / (3/4)." },
  { term: "Divisor", def: "the size of each group you are measuring with, like the 3/4 in 6 / (3/4)." },
  { term: "Measurement division", def: "division that asks how many groups of a given size fit in a total." },
];

const SIX_BAR = {
  kind: "fraction" as const,
  bars: [
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
  ],
  line: {
    max: 6,
    divisions: 4,
    points: [
      { at: { n: 3, d: 4 }, label: "3/4" },
      { at: { n: 3, d: 2 }, label: "1 1/2" },
      { at: { n: 3, d: 1 }, label: "3" },
      { at: { n: 6, d: 1 }, label: "6" },
    ],
  },
  caption: "Six wholes, each cut into 4 quarters: 24 quarters in all. A group of 3/4 uses 3 quarters, and 24 / 3 = 8 groups fit in 6.",
};

const THREE_BAR = {
  kind: "fraction" as const,
  bars: [
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
    { label: "1", parts: 4, shaded: 4 },
  ],
  caption: "Three wholes, each cut into 4 quarters: 12 quarters. Groups of 3 quarters: 12 / 3 = 4 groups of 3/4 fit in 3.",
};

export const USG6U01L1_TEACHING: USG6U01LessonData["teaching"] = {
  workedExample:
    "How many 3/4-cup servings are in 6 cups of rice? This is 6 / (3/4), and it asks a measurement question: how many groups of 3/4 fit in 6? Step 1 (cut each whole into quarters): 6 wholes hold 6 x 4 = 24 quarters. Step 2 (make groups): each serving of 3/4 uses 3 quarters, so the number of servings is 24 / 3 = 8. Step 3 (answer and check): 6 / (3/4) = 8 servings, and 8 x 3/4 = 6, so the answer rebuilds the starting amount. This builds on Grade 5 work like 4 / (1/5) = 20, where the divisor was a unit fraction: now the groups themselves are made of several unit fractions.",
  selfExplanation: {
    prompt: "The division 6 / (3/4) asks...",
    choices: [
      "You split 6 into 4 equal parts",
      "How many groups of 3/4 fit inside 6",
      "You take 3/4 away from 6 one time only and then stop counting",
    ],
    answer: "How many groups of 3/4 fit inside 6",
  },
  paired:
    "Use the bar model. How many groups of 3/4 fit in 3? -> Each whole holds 4 quarters, so 3 wholes hold 12 quarters. Groups of 3 quarters: 12 / 3 = 4 groups.",
  faded:
    "\"How many groups of 1/4 fit in 2? Each whole holds ___ quarters, so 2 wholes hold ___ quarters, and that many groups of 1/4 fit.\" -> 4; 8",
  visuals: {
    workedExample: SIX_BAR,
    paired: THREE_BAR,
  },
};

export const USG6U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many groups of 1/2 fit in 4?",
    answer: "8", accept: ["8 groups"],
    hints: [
      "Cut each whole into halves and count all the halves.",
      "4 wholes hold 4 x 2 halves.",
      "Each group of 1/2 uses 1 half, so the count of halves is the answer.",
    ],
    wrongFeedback:
      "Each whole holds 2 halves, so 4 wholes hold 8 halves. Groups of 1/2 use one half each, so 8 groups fit - not 2, which is only the count inside one whole.",
  },
  {
    n: 2, type: "short",
    question: "How many groups of 3/4 fit in 3?",
    answer: "4", accept: ["4 groups"],
    hints: [
      "Use the bar model: count the quarters in 3 wholes first.",
      "3 wholes hold 12 quarters.",
      "Make groups of 3 quarters: 12 / 3.",
    ],
    wrongFeedback:
      "3 wholes hold 12 quarters, and each group of 3/4 uses 3 quarters: 12 / 3 = 4 groups. Counting 12 alone forgets to group the quarters into servings of 3.",
    visual: THREE_BAR,
  },
  {
    n: 3, type: "mc",
    question: "What question does 5 / (1/3) ask?",
    choices: ["How many groups of 1/3 are in 5", "What is 5 minus 1/3", "How many groups of 5 are in 1/3", "What is 1/3 of 5"], answer: "How many groups of 1/3 are in 5",
    hints: [
      "The first number is the total you start with. The second number is the group size.",
      "You start with 5 and measure it using groups of 1/3.",
      "Pick the choice that starts with 5 and measures with 1/3.",
    ],
    wrongFeedback:
      "In measurement division the dividend is the total and the divisor is the group size: 5 / (1/3) asks how many groups of 1/3 are in 5. Swapping them asks a different question with a different answer.",
  },
  {
    n: 4, type: "short",
    question: "How many groups of 2/3 fit in 2?",
    answer: "3", accept: ["3 groups"],
    hints: [
      "Cut each whole into thirds and count them.",
      "2 wholes hold 6 thirds.",
      "Make groups of 2 thirds: 6 / 2.",
    ],
    wrongFeedback:
      "2 wholes hold 6 thirds, and each group of 2/3 uses 2 thirds: 6 / 2 = 3 groups. The answer 6 counts single thirds, not groups of two thirds.",
  },
  {
    n: 5, type: "short",
    question: "How many groups of 1/4 fit in 2 1/2?",
    answer: "10", accept: ["10 groups"],
    hints: [
      "Write 2 1/2 entirely in quarters.",
      "2 wholes are 8 quarters, and the extra 1/2 is 2 more quarters.",
      "Count all the quarters: each group of 1/4 uses one.",
    ],
    wrongFeedback:
      "2 1/2 is 10 quarters in all (8 quarters in the wholes plus 2 quarters in the half). Groups of 1/4 use one quarter each, so 10 groups fit.",
  },
  {
    n: 6, type: "short",
    question: "A ribbon is 4 yards long. Each bow uses 2/3 yard of ribbon. How many bows can be made?",
    answer: "6", accept: ["6 bows"],
    hints: [
      "This asks how many groups of 2/3 fit in 4.",
      "4 wholes hold 12 thirds.",
      "Make groups of 2 thirds: 12 / 2.",
    ],
    wrongFeedback:
      "Measure the ribbon in thirds: 4 yards is 12 thirds, and each bow uses 2 thirds, so 12 / 2 = 6 bows. Multiplying 4 x 2/3 measures part of the ribbon, not how many pieces fit.",
  },
  {
    n: 7, type: "mc",
    question: "Without computing, is the quotient of 1/2 / (3/4) greater than 1 or less than 1?",
    choices: ["Greater than 1", "Less than 1", "Exactly 1", "It cannot be told"], answer: "Less than 1",
    hints: [
      "Ask the measurement question: how many groups of 3/4 fit in 1/2?",
      "One full group of 3/4 is bigger than the whole amount you start with, 1/2.",
      "If not even one full group fits, the quotient is below 1.",
    ],
    wrongFeedback:
      "A group of 3/4 is larger than 1/2, so not even one full group fits in 1/2. The quotient must be less than 1 (it is 2/3).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says the number of 3/4-cup servings in 6 cups is 6 x 3/4 = 4 1/2, because you multiply the two numbers you see. Find Leo's mistake: how many servings are there really?",
    answer: "8", accept: ["8 servings"],
    hints: [
      "Multiplying 6 x 3/4 finds 3/4 of 6 cups - a part of the rice, not a count of servings.",
      "Go back to the model: 6 wholes hold 24 quarters.",
      "Group the quarters 3 at a time: 24 / 3.",
    ],
    wrongFeedback:
      "Leo found a part of a quantity, not a count of groups. In the model, 6 cups hold 24 quarters and each serving uses 3 quarters, so there are 24 / 3 = 8 servings. Check: 8 servings x 3/4 cup = 6 cups.",
  },
  {
    n: 9, type: "short",
    question: "How many groups of 5/6 fit in 5?",
    answer: "6", accept: ["6 groups"],
    hints: [
      "Cut each whole into sixths and count them.",
      "5 wholes hold 30 sixths.",
      "Make groups of 5 sixths: 30 / 5.",
    ],
    wrongFeedback:
      "5 wholes hold 30 sixths, and each group of 5/6 uses 5 sixths: 30 / 5 = 6 groups. Counting 30 alone counts single sixths, not groups.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many groups of 1/5 fit in 3? (b) How many groups of 2/5 fit in 3?",
    answer: "(a) 15 (b) 7 1/2", accept: ["15; 7 1/2", "(a) 15. (b) 7 1/2 - 3 wholes hold 15 fifths; groups of 2 fifths give 15 / 2 = 7 1/2."],
    hints: [
      "For both parts, first count the fifths in 3 wholes.",
      "3 wholes hold 15 fifths.",
      "(a) Groups of 1 fifth use the count itself. (b) Groups of 2 fifths: divide the count by 2.",
    ],
    wrongFeedback:
      "3 wholes hold 15 fifths. (a) Groups of 1/5: 15 groups. (b) Groups of 2/5: 15 / 2 = 7 1/2 groups - a quotient does not have to be a whole number; half a group still counts as part of the measurement.",
  },
];
