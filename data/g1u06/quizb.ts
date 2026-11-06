// Quiz B - retake form
// Transcribed from curriculum/content/G1U06-subtracting-within-20.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Grade 1 form: 8 questions; gates are Q6 and Q8.

import type { PracticeItem } from "../u04";

export const G1U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "11 - 2 = ___",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "17 - 9 = ___",
    choices: ["7", "8", "9"], answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Start at 18 and hop back 7. Where do you land?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Rosa has 19 pens. She gives 8 pens to Mia. How many pens does Rosa have now?",
    answer: "11 pens", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Think: 7 + 4 = 11. What is 11 - 7?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Sara does 18 - 6. She counts back: 18, 17, 16, 15, 14, 13. She says the answer is 13. What did Sara do wrong?",
    choices: [
      "Sara counted the starting number 18 as a hop, so she only hopped 5 times. 18 - 6 = 12.",
      "Sara hopped the wrong way. 18 - 6 = 13.",
      "Sara did nothing wrong. 18 - 6 = 13.",
    ],
    answer: "Sara counted the starting number 18 as a hop, so she only hopped 5 times. 18 - 6 = 12.",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Is 6 - 10 the same problem as 10 - 6? (yes / no)",
    answer: "No", accept: ["no", "No - subtraction cannot swap"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Tom has 18 marbles. Kim has 13 marbles. How many more marbles does Tom have?",
    answer: "5 more marbles", accept: ["5"],
    hints: ["", "", ""],
  },
];
