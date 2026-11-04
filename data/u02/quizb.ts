// Quiz B — retake form, parallel to Quiz A
// Transcribed from curriculum/content/U02-QUIZ-A-and-B.md (outcome AB-MAT6-N3)
// No hints in quizzes, by design — hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factor pairs of 30.",
    answer: "(1, 30), (2, 15), (3, 10), (5, 6)",
    accept: ["1 × 30, 2 × 15, 3 × 10, 5 × 6", "1x30, 2x15, 3x10, 5x6"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which number is prime?",
    choices: ["21", "27", "31", "35"], answer: "31",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write the prime factorization of 40.",
    answer: "2 × 2 × 2 × 5",
    accept: ["2 x 2 x 2 x 5", "2x2x2x5", "2³ × 5", "2^3 x 5", "2^3x5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the greatest common factor (GCF) of 18 and 27.",
    answer: "9",
    accept: ["GCF = 9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A hall has 64 chairs. Can they be set out in equal rows of 8, with no chairs left over? Answer yes or no, and justify it using prime factors.",
    answer: "Yes — 64 = 2⁶, and 8 = 2³ fits inside it (64 ÷ 8 = 8 rows)",
    accept: ["Yes", "Yes — 8 = 2^3 fits inside 64 = 2^6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the value of 2⁵.",
    answer: "32",
    accept: ["2^5 = 32"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression equals 4 × 4 × 4 × 4?",
    choices: ["4³", "4⁴", "4 × 4", "4 + 4"], answer: "4⁴",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — prime factorization",
    question: "Write the prime factorization of 96.",
    answer: "2 × 2 × 2 × 2 × 2 × 3",
    accept: ["2 x 2 x 2 x 2 x 2 x 3", "2x2x2x2x2x3", "2⁵ × 3", "2^5 x 3", "2^5x3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — divisibility",
    question: "A number has prime factorization 2³ × 3². Is the number divisible by 18? Is it divisible by 20? Answer both, using prime factors.",
    answer: "Divisible by 18: yes (18 = 2 × 3² fits inside 2³ × 3²). Divisible by 20: no (20 = 2² × 5 needs a prime factor 5; the number has no 5).",
    accept: ["Yes to 18, no to 20", "18 yes; 20 no", "Yes to 18; no to 20"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Tom has 28 red marbles and 42 blue marbles. He makes identical sets using ALL the marbles, with the same number of red marbles in every set and the same number of blue marbles in every set. What is the greatest number of sets he can make?",
    answer: "14 sets",
    accept: ["14"],
    hints: ["", "", ""],
  },
];
