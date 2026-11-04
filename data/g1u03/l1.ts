// Lesson G1U03 L1 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";

export const G1U03L1_GOAL =
  "I can look at a small group of dots and say how many, without counting every dot.";

export const G1U03L1_VOCAB = [
  { term: "Ten frame", def: "a box with two rows of five spaces. Dots go in the spaces." },
  { term: "Quick look", def: "seeing how many without counting one by one. (Teachers call this subitizing.)" },
  { term: "Pattern", def: "dots placed in a way your eyes can learn, like the dots on a die." },
];

export const G1U03L1_TEACHING = {
  workedExample:
    "A ten frame has 5 dots on the top row and 2 dots on the bottom row. How many dots? Step 1: The top row is full. A full row is 5. Step 2: There are 2 more dots below. Step 3: 5 and 2 more makes 7. Say it: \"Five and two more is seven.\" No counting needed. Model: the ten frame described in words - two rows of five boxes, top row full, two boxes filled below.",
  selfExplanation: {
    prompt: "How did you know it was 7 so fast?",
    choices: [
      "I saw 5 and 2 more.",
      "I counted every dot.",
    ],
    answer: "I saw 5 and 2 more.",
  },
  paired: "A ten frame has 5 dots on top and 4 dots on the bottom. How many dots? -> 9",
  faded:
    "\"A ten frame has 5 dots on top and 3 dots on the bottom. 5 and ___ more makes ___.\" -> 3; 8",
};

export const G1U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has 5 dots on top. The bottom row is empty. How many dots?",
    answer: "5",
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
    question: "A ten frame has 5 dots on top and 4 dots on the bottom. How many dots?",
    answer: "9",
    hints: [
      "What does a full top row give you to start with?",
      "Start at 5 and count on for the 4 bottom dots.",
      "5, then 4 more: 6, 7, 8, ___.",
    ],
    wrongFeedback:
      "The top row is 5. Count on from 5 for the bottom dots: 6, 7, 8, 9.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A ten frame has 5 dots on top and 1 dot on the bottom. Kai says: \"There are 5 dots.\" What did Kai miss?",
    answer: "Kai missed the 1 dot on the bottom. There are 6 dots.", accept: ["6", "There are 6 dots", "Kai missed the 1 dot on the bottom"],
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
    question: "Nia sees 7 dots at a glance. She puts them on a ten frame. How many boxes stay empty?",
    answer: "3",
    hints: [
      "How many boxes are on a ten frame in all?",
      "Fill 7 boxes in your mind. Count the boxes left over.",
      "10 boxes - 7 filled boxes = ___ empty boxes.",
    ],
    wrongFeedback:
      "The frame has 10 boxes. 7 dots fill 7 boxes, so 10 - 7 = 3 boxes stay empty.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ten frame has 5 dots on top and 3 dots on the bottom. How many dots are there?",
    answer: "8",
    hints: [
      "What does the full top row tell you right away?",
      "Say it in parts: the top is 5, and then there are some more on the bottom.",
      "5 and 3 more makes ___.",
    ],
    wrongFeedback:
      "Start with the full top row: 5. Then the bottom dots: 3 more. 5 and 3 more makes 8.",
  },
];
