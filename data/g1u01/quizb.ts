// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U01-numbers-to-20.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has dots in all 5 top boxes and 2 bottom boxes. How many dots are there?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write the numeral for \"sixteen.\"",
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which word matches 19?",
    choices: ["nineteen", "nine"], answer: "nineteen",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A tree has no birds in it. How many birds are in the tree?",
    answer: "0",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Count on from 16: 16, 17, ___, 19. Write the missing number.",
    answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rui writes \"thirteen\" as 31. What did Rui do wrong?",
    answer: "Rui wrote the digits the wrong way around. Thirteen is 13, not 31.", accept: ["Thirteen is 13, not 31", "Rui wrote the digits the wrong way around"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A ten frame is full, and 1 more dot sits beside it. How many dots are there in all?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the numeral for \"fourteen.\"",
    answer: "14",
    hints: ["", "", ""],
  },
];
