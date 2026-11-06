// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U03-factors-primes.md (outcome AB-G4-4N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factors of 36, in order.",
    answer: "1, 2, 3, 4, 6, 9, 12, 18, 36", accept: ["1,2,3,4,6,9,12,18,36"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is 7 a factor of 63? Answer yes or no, and write the division that proves it.",
    answer: "Yes - 63 / 7 = 9, remainder 0", accept: ["Yes 63/7=9", "Yes, 63/7=9", "Yes, 63 / 7 = 9 r 0"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which is the FOURTH multiple of 6?",
    choices: ["18", "24", "30", "12"], answer: "24",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the first five multiples of 9, in order.",
    answer: "9, 18, 27, 36, 45", accept: ["9,18,27,36,45"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "48 juice boxes are packed in equal packs, with none left over. Each pack has 8 juice boxes. How many packs are there?",
    answer: "6 packs", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Is 33 prime or composite?",
    answer: "Composite", accept: ["composite"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["0 is a prime number", "15 is a prime number", "1 is neither prime nor composite", "4 is a prime number"], answer: "1 is neither prime nor composite",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Emma lists the factors of 45 as: 1, 3, 5, 9, 45. Find the factor Emma missed, and write the complete list of factors of 45.",
    answer: "1, 3, 5, 9, 15, 45", accept: ["Emma missed 15 (3 x 15 = 45). Complete list: 1, 3, 5, 9, 15, 45", "1,3,5,9,15,45"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "There are 24 girls and 40 boys. They form teams. Every team has the same number of girls and the same number of boys, and nobody is left out. What is the greatest number of teams?",
    answer: "8 teams", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - GCF",
    question: "Find the GCF of 28 and 42.",
    answer: "14", accept: ["14 (28: 1, 2, 4, 7, 14, 28; 42: 1, 2, 3, 6, 7, 14, 21, 42; common 1, 2, 7, 14)"],
    hints: ["", "", ""],
  },
];
