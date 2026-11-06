// Lesson G1U07 L1 - transcribed from curriculum/content/G1U07-missing-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U07L1_GOAL =
  "I can find the missing part in an addition sentence.";

export const G1U07L1_VOCAB = [
  { term: "Part", def: "one piece of a whole. In 5 + 4 = 9, the parts are 5 and 4." },
  { term: "Whole", def: "what the parts make together. In 5 + 4 = 9, the whole is 9." },
  { term: "Missing part (•)", def: "the dot stands for a part we do not know yet." },
];

const G1U07L1_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 5,
    filledB: 4,
    caption: "The whole is 9. One part is 5 red dots. Count the blue part: 4. 5 + 4 = 9 — the missing part is 4.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 4,
    filledB: 3,
    caption: "The whole is 7: 4 red and 3 blue. 4 + 3 = 7.",
  },
};

export const G1U07L1_TEACHING = {
  workedExample:
    "Find • in 5 + • = 9. Think of the mat: the whole is 9. One part is 5. Find the other part. Count on from 5: 6, 7, 8, 9. That is 4 counts. So 5 + 4 = 9. The missing part is 4. Check: 5 + 4 = 9 - the parts make the whole.",
  selfExplanation: {
    prompt: "Why do we count on from 5?",
    choices: [
      "Counting on finds the missing part",
      "Counting on makes the whole bigger",
      "Counting on is faster than counting all",
    ],
    answer: "Counting on finds the missing part",
  },
  paired: "Find • in 4 + • = 7 -> 3 (count on from 4: 5, 6, 7 - 3 counts; check: 4 + 3 = 7)",
  faded:
    "\"6 + • = 10. Count on from 6: 7, 8, 9, 10. That is 4 counts, so the missing part is ___\" -> 4",
  visuals: G1U07L1_VISUALS,
};

export const G1U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find •: 3 + • = 8.",
    answer: "5",
    hints: [
      "The whole is 8. One part is 3. What must the other part do?",
      "Count on from 3 up to 8: 4, 5, 6, 7, 8. Keep track of your counts.",
      "You counted 5 steps, so 3 + 5 = 8. The missing part is the count you made.",
    ],
    wrongFeedback: "If you said 8, that is the whole, not a part. The parts must make 8 together.",
  },
  {
    n: 2, type: "short",
    question: "A ten frame has 7 boxes filled. It holds 10: 7 + • = 10. Find •.",
    answer: "3",
    visual: {
      kind: "tenFrame",
      filledA: 7,
      caption: "7 boxes are filled. The missing part is hiding in the empty boxes — count them: 7 + 3 = 10.",
    },
    hints: [
      "How many boxes are empty in the ten frame?",
      "Count on from 7 to 10: 8, 9, 10.",
      "That is 3 counts: 7 + 3 = 10.",
    ],
    wrongFeedback: "7 is the filled boxes. The missing part is the empty boxes: 3.",
  },
  {
    n: 3, type: "mc",
    question: "Find •: • + 4 = 9.",
    choices: ["4", "5", "13"], answer: "5",
    hints: [
      "The whole is 9. Can the missing part be bigger than the whole?",
      "Count on from 4: 5, 6, 7, 8, 9. Count your steps.",
      "You counted 5 steps: 5 + 4 = 9.",
    ],
    wrongFeedback: "4 just copies the known part, and 13 is bigger than the whole 9. A part can never be bigger than its whole.",
  },
  {
    n: 4, type: "short",
    question: "Find •: 2 + • = 6.",
    answer: "4",
    hints: [
      "The whole is 6. Start at 2 and count on.",
      "Count: 3, 4, 5, 6. How many counts was that?",
      "It was 4 counts: 2 + 4 = 6.",
    ],
    wrongFeedback: "If you said 6, that is the whole. Start at 2 and count up to 6.",
  },
  {
    n: 5, type: "short",
    question: "Sam has 5 red pens. He has 11 pens in all. The rest are blue: 5 + • = 11. How many blue pens?",
    answer: "6",
    visual: {
      kind: "tenFrame",
      filledA: 5,
      filledB: 5,
      extras: 1,
      extrasTone: "b",
      caption: "11 pens in all. The frame holds 10 — 5 red and 5 blue — and 1 more blue pen sits beside it. Blue pens: 5 + 1 = 6.",
    },
    hints: [
      "The whole is 11 pens. One part is the 5 red pens. What is the other part?",
      "Count on from 5: 6, 7, 8, 9, 10, 11.",
      "That is 6 counts: 5 + 6 = 11.",
    ],
    wrongFeedback: "If you said 11, that is all the pens. Only 5 are red - the blue pens are the rest.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia solves 6 + • = 10. She says • = 16. What is • really?",
    answer: "4",
    accept: ["Mia added 6 + 10 = 16. The missing part must make 10 in all: 6 + 4 = 10, so • = 4."],
    hints: [
      "Try Mia's number: is 6 + 16 equal to 10?",
      "The whole is only 10, so the missing part must be smaller than 10. Count on from 6: 7, 8, 9, 10.",
      "That is 4 counts - the missing part is 4, not 16.",
    ],
    wrongFeedback: "Mia added the two numbers she could see. But the dot is a part - the parts must make the whole, 10.",
  },
  {
    n: 7, type: "short",
    question: "Find •: • + 6 = 13.",
    answer: "7",
    hints: [
      "The whole is 13. One part is 6. Start at 6 and count on to 13.",
      "Count: 7, 8, 9, 10, 11, 12, 13.",
      "That is 7 counts: 7 + 6 = 13.",
    ],
    wrongFeedback: "If you said 13, that is the whole. A part must be smaller than 13 here.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find •: 8 + • = 12.",
    answer: "4",
    visual: {
      kind: "tenFrame",
      filledA: 8,
      filledB: 2,
      extras: 2,
      extrasTone: "b",
      caption: "8 + • = 12. Two more fill the frame, and 2 more sit beside it: the missing part is 4.",
    },
    hints: [
      "The whole is 12. One part is 8. Find the other part.",
      "Count on from 8: 9, 10, 11, 12.",
      "That is 4 counts: 8 + 4 = 12.",
    ],
    wrongFeedback: "Start at 8 and count up to 12. The number of counts is the missing part.",
  },
];
