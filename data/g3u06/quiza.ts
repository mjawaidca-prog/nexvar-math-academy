// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U06-fractions.md (outcome AB-G3-3N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A whole is split into 9 equal parts. What fraction is one part?",
    answer: "1/9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A rectangle is split into 12 equal parts. 5 parts are shaded. What fraction is shaded?",
    answer: "5/12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "In 7/12, the denominator 12 tells you...",
    choices: ["how many parts are shaded", "the total number of equal parts in the whole", "how many wholes there are", "the number of parts not shaded"], answer: "the total number of equal parts in the whole",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Six one-sevenths make what fraction?",
    answer: "6/7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is exactly one whole?",
    choices: ["11/12", "1/12", "12/12", "6/12"], answer: "12/12",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A number line from 0 to 1 is split into 6 equal spaces. What fraction is the fifth tick from 0?",
    answer: "5/6",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Same whole: 3/12 ___ 9/12. Write < or >.",
    answer: "<", accept: ["3/12 < 9/12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara shades all 5 parts of a shape split into 5 equal parts. She says: \"5/5 is MORE than one whole, because the numerator is 5.\" Find Sara's mistake.",
    answer: "5/5 is exactly one whole", accept: ["5/5 is EXACTLY one whole. All 5 parts of the one whole are counted - the whole is complete, not passed. Numerator equal to denominator always means exactly one whole", "Exactly one whole", "One whole", "5/5 = 1"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A small water bottle and a large water bottle are both filled to 3/4. Do they hold the same amount of water?",
    answer: "No", accept: ["No. Both bottles show the fraction 3/4, but the wholes are different sizes - the large bottle's 3/4 is more water than the small bottle's 3/4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Same whole: which is greater, 5/6 or 5/9? (b) Is 11/12 closer to 1/2 or to 1?",
    answer: "(a) 5/6 (b) Closer to 1", accept: ["5/6; closer to 1", "5/6, closer to 1", "(a) 5/6 (b) closer to 1"],
    hints: ["", "", ""],
  },
];
