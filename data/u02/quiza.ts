// Quiz A — first-attempt form
// Transcribed from curriculum/content/U02-QUIZ-A-and-B.md (outcome AB-MAT6-N3)
// No hints in quizzes, by design — hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factor pairs of 42.",
    answer: "(1, 42), (2, 21), (3, 14), (6, 7)",
    accept: ["1 × 42, 2 × 21, 3 × 14, 6 × 7", "1x42, 2x21, 3x14, 6x7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which number is prime?",
    choices: ["25", "29", "33", "39"], answer: "29",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write the prime factorization of 90.",
    answer: "2 × 3 × 3 × 5",
    accept: ["2 x 3 x 3 x 5", "2x3x3x5", "2 × 3² × 5", "2 x 3^2 x 5", "2x3^2x5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the greatest common factor (GCF) of 16 and 20.",
    answer: "4",
    accept: ["GCF = 4"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A hall has 54 chairs. Can they be set out in equal rows of 6, with no chairs left over? Answer yes or no, and justify it using prime factors.",
    answer: "Yes — 54 = 2 × 3³, and 6 = 2 × 3 fits inside it (54 ÷ 6 = 9 rows)",
    accept: ["Yes — 6 = 2 x 3 fits inside 54 = 2 x 3^3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the value of 3³.",
    answer: "27",
    accept: ["3^3 = 27"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression equals 5 × 5 × 5?",
    choices: ["5²", "3⁵", "5³", "15³"], answer: "5³",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — prime factorization",
    question: "Write the prime factorization of 108.",
    answer: "2 × 2 × 3 × 3 × 3",
    accept: ["2 x 2 x 3 x 3 x 3", "2x2x3x3x3", "2² × 3³", "2^2 x 3^3", "2^2x3^3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — divisibility",
    question: "A number has prime factorization 2² × 3 × 5. Is the number divisible by 12? Is it divisible by 9? Answer both, using prime factors.",
    answer: "Divisible by 12: yes (12 = 2² × 3 fits inside 2² × 3 × 5). Divisible by 9: no (9 = 3² needs two 3s; the number has only one 3).",
    accept: ["Yes to 12, no to 9", "12 yes; 9 no", "Yes to 12; no to 9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Maya has 24 red stickers and 32 blue stickers. She makes identical gift bags using ALL the stickers, with the same number of red stickers in every bag and the same number of blue stickers in every bag. What is the greatest number of bags she can make?",
    answer: "8 bags",
    accept: ["8"],
    hints: ["", "", ""],
  },
];
