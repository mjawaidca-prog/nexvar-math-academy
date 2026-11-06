// Lesson G1U01 L1 - transcribed from curriculum/content/G1U01-numbers-to-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U01L1_GOAL =
  "I can show a number with objects, with a picture, and with a numeral.";

export const G1U01L1_VOCAB = [
  { term: "Numeral", def: "the written sign for a number, like 7." },
  { term: "Count", def: "say the number words in order, one for each thing." },
  { term: "Ten frame", def: "a box with 10 spaces, 5 on top and 5 on the bottom." },
  { term: "Picture", def: "a drawing that shows how many." },
];

const G1U01L1_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 7,
    numerals: true,
    caption: "Count the dots: 5 on top, then 6, 7. The last word said is how many: 7.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 4,
    caption: "4 dots, all on the top row.",
  },
};

export const G1U01L1_TEACHING = {
  workedExample:
    "A ten frame has dots in all 5 top boxes and in 2 bottom boxes. How many dots are there? Step 1: Touch each dot and say one number word: 1, 2, 3, 4, 5 on top. Step 2: Keep counting on the bottom: 6, 7. Step 3: The last word said is 7. There are 7 dots. The numeral is 7. Say it plainly: one word for each dot, and the last word tells how many.",
  selfExplanation: {
    prompt: "How do you know there are 7 dots?",
    choices: [
      "The last word I said was 7",
      "The first word I said tells how many",
    ],
    answer: "The last word I said was 7",
  },
  paired: "A ten frame has 4 dots, all on the top row. How many dots are there? -> 4",
  faded:
    "\"A picture shows 6 stars. Count the stars and write the numeral: ___.\" -> 6",
  visuals: G1U01L1_VISUALS,
};

export const G1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has dots in all 5 top boxes and 3 bottom boxes. How many dots are there?",
    answer: "8",
    visual: {
      kind: "tenFrame",
      filledA: 8,
      caption: "5 on top and 3 more below: 8 dots.",
    },
    hints: [
      "How many dots fill the top row of a ten frame?",
      "Start with the top row: 5. Count on for each bottom dot.",
      "5, then 6, 7, ___ - the last word is your answer.",
    ],
    wrongFeedback:
      "Count the top row first: 5. Then count on: 6, 7, 8. The last word tells how many.",
  },
  {
    n: 2, type: "short",
    question: "A picture shows two rows of apples. The top row has 4 apples and the bottom row has 3 apples. How many apples are there in all?",
    answer: "7",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [4, 3],
      caption: "4 apples on top, 3 below — count them all: 7.",
    },
    hints: [
      "Do you count only the top row, or every apple?",
      "Count the top row: 4. Keep counting the bottom row.",
      "4, then 5, 6, ___ - write the last word.",
    ],
    wrongFeedback:
      "Count every apple once: 4 on top, then 5, 6, 7 on the bottom. Count them all, not just one row.",
  },
  {
    n: 3, type: "mc",
    question: "Which ten frame shows 5?",
    choices: ["Dots in all 5 top boxes, no dots on the bottom", "Dots in 4 top boxes, no dots on the bottom"], answer: "Dots in all 5 top boxes, no dots on the bottom",
    hints: [
      "How many dots must the right frame show?",
      "Count A: the top row is full. Count B: one top box is empty.",
      "A full top row counts to 5 - pick that frame.",
    ],
    wrongFeedback:
      "Count the dots in each frame. A counts 1, 2, 3, 4, 5. B stops at 4.",
  },
  {
    n: 4, type: "short",
    question: "A picture shows stars in two rows. There are 5 stars on top and 5 stars below. How many stars are there?",
    answer: "10",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [5, 5],
      caption: "5 stars and 5 stars: 10.",
    },
    hints: [
      "How many stars are in the top row?",
      "Count on from 5 for the bottom row.",
      "5, 6, 7, 8, 9, ___ - write the last word.",
    ],
    wrongFeedback:
      "Count on from the top row: 5, then 6, 7, 8, 9, 10. Two rows of 5 fill the count to 10.",
  },
  {
    n: 5, type: "short",
    question: "A picture shows dots in 3 rows, with 3 dots in each row. How many dots are there?",
    answer: "9",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 3,
      caption: "3 rows of 3 dots: 9.",
    },
    hints: [
      "How many rows? Three rows.",
      "Count every dot. Say one word for each dot.",
      "Row 1: 1, 2, 3. Row 2: 4, 5, 6. Row 3: 7, 8, ___.",
    ],
    wrongFeedback:
      "Touch each dot. Say one word for each dot: 1, 2, 3, 4, 5, 6, 7, 8, 9.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam counts 6 dots. He says: \"1, 2, 3, 5, 6, 7.\" He says there are 7 dots. What did Sam do wrong?",
    choices: ["He skipped the word 4", "He counted too slowly", "He started at 7"], answer: "He skipped the word 4",
    hints: [
      "Say Sam's words out loud: 1, 2, 3, 5, 6, 7. Which word is missing?",
      "The counting words go in order. After 3 comes a word Sam never said.",
      "Sam never said the word 4. Pick the choice that says what he skipped.",
    ],
    wrongFeedback:
      "Say Sam's words slowly: 1, 2, 3, then 5. One word is missing. A skipped word makes the last word too big.",
  },
  {
    n: 7, type: "short",
    question: "A ten frame has dots in all 5 top boxes and 1 bottom box. Write the numeral for how many dots there are.",
    answer: "6",
    visual: {
      kind: "tenFrame",
      filledA: 6,
      caption: "Count them, then write the numeral: 6.",
    },
    hints: [
      "How many dots are on the top row?",
      "Count on from the top row for the one bottom dot.",
      "5, then one more is ___ - write it as a numeral.",
    ],
    wrongFeedback:
      "Count the top row: 5. Count on one more: 6. Write that number as a numeral.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ten frame is full, and 3 more dots sit beside it. How many dots are there in all?",
    answer: "13",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      extras: 3,
      caption: "A full frame is 10, and 3 more beside it: 13.",
    },
    hints: [
      "How many dots are in a full ten frame?",
      "Start at 10 and count on for the 3 extra dots.",
      "10, 11, 12, ___ - write the last word.",
    ],
    wrongFeedback:
      "A full ten frame is 10 dots. Count on from 10: 11, 12, 13.",
  },
];
