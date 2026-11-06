// Lesson G1U07 L5 - transcribed from curriculum/content/G1U07-missing-numbers.md
import type { PracticeItem } from "../u04";

export const G1U07L5_GOAL =
  "I can say addition facts with addends to 10, and say their subtraction partners.";

export const G1U07L5_VOCAB = [
  { term: "Partner fact", def: "the subtraction fact that belongs with an addition fact. 7 + 3 = 10 has partners 10 − 3 = 7 and 10 − 7 = 3." },
  { term: "Recall", def: "say the answer when you know it. Counting on is a good way to learn it." },
  { term: "Subtraction partner", def: "taking the whole apart again: the whole take away one part gives the other part." },
];

export const G1U07L5_TEACHING = {
  workedExample:
    "Know it: 7 + 3 = 10. Now say its partners: 10 − 3 = 7 and 10 − 7 = 3. One fact learned, three facts known: the whole is 10, the parts are 7 and 3, and taking the whole apart gives a part back.",
  selfExplanation: {
    prompt: "Why is 10 − 3 = 7?",
    choices: [
      "It is the partner of 7 + 3 = 10",
      "We always take away 3",
      "Because 3 is smaller than 10",
    ],
    answer: "It is the partner of 7 + 3 = 10",
  },
  paired: "4 + 6 = 10. What is 10 − 6? -> 4 (the partner gives back the other part)",
  faded:
    "\"8 + 2 = 10, so 10 − 2 = ___\" -> 8",
};

export const G1U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Say the fact: 6 + 3 = ?",
    answer: "9",
    hints: [
      "This is a know-it fact: addends to 10. Picture the ten frame: 6 filled and 3 more.",
      "6 and 3 more makes 9 - count on to check: 7, 8, 9.",
      "6 + 3 = 9.",
    ],
    wrongFeedback: "Count on from 6: 7, 8, 9. 6 + 3 = 9. Say it once more to help you know it.",
  },
  {
    n: 2, type: "short",
    question: "Say the partner: 9 − 6 = ?",
    answer: "3",
    hints: [
      "Think of the addition fact with 9 and 6: 6 + ? = 9.",
      "6 + 3 = 9, so taking 6 from 9 gives the other part.",
      "9 − 6 = 3.",
    ],
    wrongFeedback: "Use the partner: 6 + 3 = 9, so 9 − 6 = 3.",
  },
  {
    n: 3, type: "mc",
    question: "Find •: 8 + • = 10.",
    choices: ["1", "2", "3"], answer: "2",
    hints: [
      "Picture the ten frame with 8 filled. How many boxes are empty?",
      "Count the empty boxes: 2.",
      "8 + 2 = 10, so • = 2.",
    ],
    wrongFeedback: "Only 2 boxes are empty on a ten frame with 8 filled.",
  },
  {
    n: 4, type: "short",
    question: "Say the partner: 10 − 4 = ?",
    answer: "6",
    hints: [
      "Think: 4 + ? = 10.",
      "On the ten frame, 4 filled means 6 empty.",
      "10 − 4 = 6.",
    ],
    wrongFeedback: "The partners of 10 are 4 and 6. Taking away 4 leaves 6.",
  },
  {
    n: 5, type: "short",
    question: "10 ducks are swimming. Some fly away. Now 6 ducks are swimming. How many ducks flew away?",
    answer: "4",
    hints: [
      "Start: 10 ducks. Left: 6 ducks. The flown ducks are the missing take-away.",
      "Use the partner: 6 + ? = 10.",
      "6 + 4 = 10, so 4 ducks flew away.",
    ],
    wrongFeedback: "If you said 6, that is the ducks still swimming. The missing part makes 10 with 6.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Zoe says: \"7 + 2 = 9, so 9 − 2 = 8.\" What is 9 − 2 really?",
    answer: "9 − 2 = 7",
    accept: ["The partner of 7 + 2 = 9 is 9 − 2 = 7: taking away a part gives back the other part. Zoe's 8 is not in the family 2, 7, 9 at all.", "9 - 2 = 7", "7"],
    hints: [
      "Every fact in this family uses only 2, 7, and 9. Is 8 allowed in?",
      "9 − 2 must give a part: 2 or 7.",
      "It gives the other part: 9 − 2 = 7.",
    ],
    wrongFeedback: "Partners give back a family number. 8 is a stranger here - the answer is 7.",
  },
  {
    n: 7, type: "short",
    question: "Find •: 9 − • = 3.",
    answer: "6",
    hints: [
      "The family is 3, 6, 9. Which number is the missing take-away?",
      "Think of the partner: 3 + ? = 9.",
      "3 + 6 = 9, so • = 6.",
    ],
    wrongFeedback: "Use the partner fact: the parts of 9 here are 3 and 6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Say the fact: 7 + • = 10. Find •.",
    answer: "3",
    hints: [
      "Picture the ten frame: 7 boxes filled. Count the empty boxes.",
      "The partner fact is 10 − 7, and the partners of 10 are 7 and 3.",
      "7 + 3 = 10, so • = 3.",
    ],
    wrongFeedback: "7 needs 3 more to make 10. 7 and 3 are partners of 10.",
  },
];
