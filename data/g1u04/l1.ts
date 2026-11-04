// Lesson G1U04 L1 - transcribed from curriculum/content/G1U04-making-10.md
import type { PracticeItem } from "../u04";

export const G1U04L1_GOAL =
  "I can see numbers from 11 to 20 as a full ten and some more.";

export const G1U04L1_VOCAB = [
  { term: "Ten frame", def: "a box with two rows of five spaces. A full frame is one ten." },
  { term: "Full ten", def: "all 10 boxes filled. It is worth 10, all by itself." },
  { term: "Some more", def: "the extra dots beside a full ten. They tell you the rest of the number." },
  { term: "Teen number", def: "a number from 11 to 20. Every teen number is a full ten and some more." },
];

export const G1U04L1_TEACHING = {
  workedExample:
    "A ten frame is full. There are 3 more dots beside it. How many dots in all? Step 1: The full frame is a whole ten: 10. Step 2: Count the extras: 3 more. Step 3: 10 and 3 more makes 13.",
  selfExplanation: {
    prompt: "13 is...",
    choices: [
      "10 and 3 more.",
      "3 and 3 more.",
    ],
    answer: "10 and 3 more.",
  },
  paired: "A full ten frame and 5 more dots. How many dots in all? -> 15",
  faded:
    "\"A full ten frame and 2 more dots make ___.\" -> 12",
};

export const G1U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A full ten frame and 1 more dot. How many dots in all?",
    answer: "11",
    hints: [
      "What is a full frame worth, before the extras?",
      "The frame gives you 10. The extra dot adds 1 more.",
      "10 and 1 more is ___.",
    ],
    wrongFeedback:
      "Start with the full ten: 10. Then 1 more: 11.",
  },
  {
    n: 2, type: "short",
    question: "How many is 10 and 4 more?",
    answer: "14",
    hints: [
      "Which part of the number is already a whole ten?",
      "Picture the full frame (10), then 4 loose dots beside it.",
      "Count on from 10, four times: 11, 12, 13, ___.",
    ],
    wrongFeedback:
      "The ten is already counted. 10 and 4 more: 11, 12, 13, 14.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is 10 and 7 more?",
    choices: ["15", "17", "70"], answer: "17",
    hints: [
      "Is the answer a teen number or a huge number?",
      "A full ten and 7 extras land between 11 and 20 - start at 10 and count 7 more.",
      "10, then 7 more lands on ___.",
    ],
    wrongFeedback:
      "10 and 7 more is 17 - a teen number. C (70) is a much bigger number; a full ten and only 7 extras can never reach it.",
  },
  {
    n: 4, type: "short",
    question: "A full ten frame and 6 more dots. How many dots in all?",
    answer: "16",
    hints: [
      "What do you count first: the frame or the extras?",
      "The full frame is 10. The extras are 6. Put them together.",
      "10 and 6 more is ___.",
    ],
    wrongFeedback:
      "Full frame first: 10. Then count the 6 extras on: 16.",
  },
  {
    n: 5, type: "short",
    question: "Ana has one full ten frame of stickers and 5 extra stickers. How many stickers does Ana have?",
    answer: "15",
    hints: [
      "How many stickers are in a full frame?",
      "The frame holds 10. The extras are 5 - a full row's worth.",
      "10 stickers and 5 more is ___ stickers.",
    ],
    wrongFeedback:
      "The full frame is 10 stickers. 5 extras make 10 and 5 more: 15.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben sees a full ten frame and 4 more dots. Ben says: \"That is 10 dots.\" What did Ben forget?",
    answer: "Ben forgot the 4 more dots. There are 14 dots.", accept: ["14", "Ben forgot the 4 more dots", "There are 14 dots"],
    hints: [
      "What two things did Ben need to count?",
      "Ben counted the full frame (10) but not the dots beside it. There are 4 dots beside it.",
      "10 and 4 more is ___ dots - Ben stopped too soon.",
    ],
    wrongFeedback:
      "Ben counted only the frame. The extras count too: 10 and 4 more makes 14.",
  },
  {
    n: 7, type: "short",
    question: "How many is 10 and 10 more?",
    answer: "20",
    hints: [
      "What happens when the \"some more\" is itself a whole ten?",
      "Picture two full frames side by side: 10 and another 10.",
      "10 and 10 more is ___.",
    ],
    wrongFeedback:
      "Two full tens: 10 and 10 more makes 20, the biggest teen number.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the number that is 10 and 8 more.",
    answer: "18",
    hints: [
      "What number do you start from?",
      "Start at the full ten (10) and count on 8 more, one at a time.",
      "10 -> 11, 12, 13, 14, 15, 16, 17, ___.",
    ],
    wrongFeedback:
      "Start at 10 and count 8 more: 11, 12, 13, 14, 15, 16, 17, 18.",
  },
];
