// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U03-factors-primes.md (outcome AB-G4-4N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factors of 28, in order.",
    answer: "1, 2, 4, 7, 14, 28", accept: ["1,2,4,7,14,28"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is 8 a factor of 72? Answer yes or no, and write the division that proves it.",
    answer: "Yes - 72 / 8 = 9, remainder 0", accept: ["Yes 72/8=9", "Yes, 72/8=9", "Yes, 72 / 8 = 9 r 0"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which is the THIRD multiple of 9?",
    choices: ["18", "27", "36", "9"], answer: "27",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the first five multiples of 11, in order.",
    answer: "11, 22, 33, 44, 55", accept: ["11,22,33,44,55"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "45 chairs are set out in equal rows, with none left over. Each row has 9 chairs. How many rows are there?",
    answer: "5 rows", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Is 25 prime or composite?",
    answer: "Composite", accept: ["composite"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["1 is a prime number", "2 is the only even prime number", "All even numbers are prime", "27 is a prime number"], answer: "2 is the only even prime number",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah lists the factors of 42 as: 1, 2, 3, 6, 7, 14, 42. Find the factor Noah missed, and write the complete list of factors of 42.",
    answer: "1, 2, 3, 6, 7, 14, 21, 42", accept: ["Noah missed 21 (2 x 21 = 42). Complete list: 1, 2, 3, 6, 7, 14, 21, 42", "1,2,3,6,7,14,21,42"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "30 red pens and 42 blue pens are put into kits. Every kit gets the same number of red pens and the same number of blue pens, and no pens are left over. What is the greatest number of kits?",
    answer: "6 kits", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - GCF",
    question: "Find the GCF of 32 and 40.",
    answer: "8", accept: ["8 (32: 1, 2, 4, 8, 16, 32; 40: 1, 2, 4, 5, 8, 10, 20, 40; common 1, 2, 4, 8)"],
    hints: ["", "", ""],
  },
];
