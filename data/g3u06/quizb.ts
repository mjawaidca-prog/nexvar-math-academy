// Quiz B - parallel retake form
// Transcribed from curriculum/content/G3U06-fractions.md (outcome AB-G3-3N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A whole is split into 7 equal parts. What fraction is one part?",
    answer: "1/7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A group of 10 counters is one whole group. 6 counters are coloured. What fraction of the group is coloured?",
    answer: "6/10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "In 4/9, the numerator 4 tells you...",
    choices: ["the total number of equal parts in the whole", "how many equal parts are counted", "how many wholes there are", "the size of each part"], answer: "how many equal parts are counted",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 3/8 as a sum of unit fractions.",
    answer: "1/8 + 1/8 + 1/8",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is exactly one whole?",
    choices: ["9/10", "10/10", "1/10", "5/10"], answer: "10/10",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A number line from 0 to 1 is split into 8 equal spaces. What fraction is the third tick from 0?",
    answer: "3/8",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Same whole: 4/5 ___ 4/9. Write < or >.",
    answer: ">", accept: ["4/5 > 4/9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar shades all 7 parts of a shape split into 7 equal parts. He says: \"7/7 is MORE than one whole, because the numerator is 7.\" Find Omar's mistake.",
    answer: "7/7 is exactly one whole", accept: ["7/7 is EXACTLY one whole. All 7 parts of the one whole are counted - the whole is complete, not passed. Numerator equal to denominator always means exactly one whole"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A tiny cake and a huge cake are each cut into 6 equal parts. Is one part of the tiny cake the same amount as one part of the huge cake?",
    answer: "No", accept: ["No. Each part is 1/6 - of different-sized wholes. One part of the huge cake is a much bigger amount"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Same whole: which is greater, 4/7 or 4/11? (b) Is 1/9 closer to 0 or to 1/2?",
    answer: "(a) 4/7 (b) Closer to 0", accept: ["4/7; closer to 0", "4/7, closer to 0", "(a) 4/7 (b) closer to 0"],
    hints: ["", "", ""],
  },
];
