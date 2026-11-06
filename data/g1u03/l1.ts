// Lesson G1U03 L1 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U03L1_GOAL =
  "I can look at a small group of dots and say how many, without counting every dot.";

export const G1U03L1_VOCAB = [
  { term: "Ten frame", def: "a box with two rows of five spaces. Dots go in the spaces." },
  { term: "Quick look", def: "seeing how many without counting one by one." },
  { term: "Pattern", def: "dots placed in a way your eyes can learn, like the dots on a die." },
];

export const G1U03L1_TEACHING = {
  workedExample:
    "A ten frame has 5 dots on the top row and 2 dots on the bottom row. How many dots? Step 1: The top row is full. A full row is 5. Step 2: There are 2 more dots below. Step 3: 5 and 2 more makes 7. Say it: \"Five and two more is seven.\" You can see it as 5 and 2 more.",
  selfExplanation: {
    prompt: "How can you know it is 7 without counting every dot?",
    choices: [
      "I saw 5 and 2 more.",
      "I counted every dot.",
      "I saw 5 and 5 more.",
    ],
    answer: "I saw 5 and 2 more.",
  },
  paired: "A ten frame has 5 dots on top and 4 dots on the bottom. How many dots? -> 9",
  faded:
    "\"A ten frame has 5 dots on top and 3 dots on the bottom. 5 and ___ more makes ___.\" -> 3; 8",
  visuals: {
    workedExample: { kind: "tenFrame", filledA: 7, caption: "The top row is full — that is 5. Two more dots sit below: 5 and 2 more makes 7. No counting needed." } satisfies VisualSpec,
    paired: { kind: "tenFrame", filledA: 9, caption: "A full row of 5 on top, and 4 below: 5 and 4 more makes 9." } satisfies VisualSpec,
  },
};

export const G1U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has 5 dots on top and none on the bottom. How many dots?",
    answer: "5",
    visual: { kind: "tenFrame", filledA: 5, caption: "The top row is full and the bottom row is empty: 5 dots." } satisfies VisualSpec,
    hints: [
      "Is the top row full?",
      "A full row on a ten frame holds 5 dots, and this frame has nothing below.",
      "A full top row with an empty bottom row is ___ dots.",
    ],
    wrongFeedback:
      "A full top row is always 5. There are no more dots below, so the number is 5.",
  },
  {
    n: 2, type: "mc",
    question: "Dots sit in two rows of three. How many dots?",
    choices: ["5", "6", "8"], answer: "6",
    visual: { kind: "array", layout: "grid", rowCounts: [3, 3], caption: "The dots sit in two rows of three." } satisfies VisualSpec,
    hints: [
      "How many rows of dots are there?",
      "Picture the domino: each row has 3 dots.",
      "3 dots and 3 more dots makes ___ dots.",
    ],
    wrongFeedback:
      "Look at the shape: two rows, and each row has 3 dots. 3 and 3 makes 6.",
  },
  {
    n: 3, type: "short",
    question: "A ten frame is full. Every box has a dot. How many dots?",
    answer: "10",
    visual: { kind: "tenFrame", filledA: 10, caption: "Every box has a dot. A full ten frame holds 10 dots." } satisfies VisualSpec,
    hints: [
      "How many boxes does a ten frame have in all?",
      "Two rows of five boxes, and every box is filled.",
      "5 boxes and 5 more boxes, all filled, is ___ dots.",
    ],
    wrongFeedback:
      "A full ten frame has two full rows: 5 and 5 more. That makes 10.",
  },
  {
    n: 4, type: "short",
    question: "Dots sit in the four corners of a square. How many dots?",
    answer: "4",
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2], caption: "One dot in each corner of the square: 4 dots." } satisfies VisualSpec,
    hints: [
      "Where are the dots sitting?",
      "A square has four corners - count the corners in your head.",
      "One dot in each of four corners is ___ dots.",
    ],
    wrongFeedback:
      "A square has four corners, and there is one dot in each corner. The corners pattern is 4.",
  },
  {
    n: 5, type: "short",
    question: "A ten frame has 5 dots on top and 2 dots on the bottom. How many dots?",
    answer: "7",
    visual: { kind: "tenFrame", filledA: 7, caption: "5 on top and 2 below: 7 dots." } satisfies VisualSpec,
    hints: [
      "What does a full top row give you to start with?",
      "Start at 5 and count on for the 2 bottom dots.",
      "5, then 2 more: 6, ___.",
    ],
    wrongFeedback:
      "The top row is 5. Count on from 5 for the bottom dots: 6, 7.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A ten frame has 5 dots on top and 1 dot on the bottom. Kai says: \"There are 5 dots.\" How many dots are there?",
    answer: "6", accept: ["There are 6 dots", "Kai missed the 1 dot on the bottom"],
    visual: { kind: "tenFrame", filledA: 6, caption: "Look again: 5 dots on top and 1 more dot below. Kai missed the bottom dot — there are 6." } satisfies VisualSpec,
    hints: [
      "What two parts of the frame do you need to look at?",
      "Kai looked at only one row. The frame has a top part AND a bottom part.",
      "5 on top and 1 more on the bottom makes ___ dots - one more than Kai said.",
    ],
    wrongFeedback:
      "Kai saw the top row and stopped. A full top row (5) AND 1 more dot makes 6.",
  },
  {
    n: 7, type: "short",
    question: "Nia puts 7 dots on a ten frame. How many boxes stay empty?",
    answer: "3",
    visual: { kind: "tenFrame", filledA: 7, caption: "Nia's 7 dots on the frame. The boxes with no dot are the empty ones — count them." } satisfies VisualSpec,
    hints: [
      "How many boxes are on a ten frame in all?",
      "Fill 7 boxes in your mind. Count the boxes left over.",
      "Fill 7 boxes and count what is left: 8, 9, 10 - that many boxes are empty: ___.",
    ],
    wrongFeedback:
      "The frame has 10 boxes. 7 dots fill 7 boxes. Count the boxes with no dot: 3 boxes stay empty.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ten frame has 5 dots on top and 1 dot on the bottom. How many dots are there?",
    answer: "6",
    visual: { kind: "tenFrame", filledA: 6, caption: "A full row of 5, and 1 more below: 6 dots." } satisfies VisualSpec,
    hints: [
      "What does the full top row tell you right away?",
      "Say it in parts: the top is 5, and then there is some more on the bottom.",
      "5 and 1 more makes ___.",
    ],
    wrongFeedback:
      "Start with the full top row: 5. Then the bottom dot: 1 more. 5 and 1 more makes 6.",
  },
];
