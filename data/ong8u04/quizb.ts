// Quiz B - parallel retake form
// ON G8 C1.1/C1.3/C1.4 patterns with rational numbers and algebra.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG8U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the constant rate of the pattern 2/3, 7/6, 5/3, 13/6, ...?",
    choices: ["+1/3", "+1/2", "+2/3"],
    answer: "+1/2",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Extend the pattern: 9.6, 8.7, 7.8, ___",
    answer: "6.9", accept: ["6.9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pattern has nth term t = (3/2)n + 2. What is term 6?",
    answer: "11", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which expression gives the nth term of the pattern 6, 10, 14, 18, ...?",
    choices: ["t = 4n + 6", "t = 4n + 2", "t = 6n + 4"],
    answer: "t = 4n + 2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the missing term: -5/6, -1/6, 1/2, ___, 11/6",
    answer: "7/6", accept: ["7/6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A pattern has nth term t = -4n + 30. For which term position n is the term equal to 6?",
    answer: "6", accept: ["n = 6", "6th"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Pattern A shrinks with rate -1/3 per term. Pattern B shrinks with rate -0.8 per term. Which shrinks faster?",
    choices: ["Pattern A", "Pattern B", "They shrink at the same rate"],
    answer: "Pattern B",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 3/7, 6/7, 9/7, 12/7, ...? (b) What is term 7?",
    answer: "(a) 3/7 (b) 3", accept: ["3/7; 3", "3/7 and 3", "(a) 3/7 (b) 3"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A pattern has nth term t = 0.25n + 5. What is term 16?",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Ana says term 6 of the pattern 12, 9.5, 7, 4.5, ... is -1. (a) Is Ana right? Answer yes or no. (b) Give the correct term 6.",
    answer: "(a) No (b) -0.5", accept: ["no; -0.5", "No - -0.5", "(a) No (b) -0.5"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
];
