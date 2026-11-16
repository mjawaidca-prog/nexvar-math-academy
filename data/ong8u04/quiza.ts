// Quiz A - first attempt form
// ON G8 C1.1/C1.3/C1.4 patterns with rational numbers and algebra.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG8U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the constant rate of the pattern 1/2, 5/4, 2, 11/4, ...?",
    choices: ["+1/2", "+3/4", "+1"],
    answer: "+3/4",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Extend the pattern: 7.2, 6.5, 5.8, ___",
    answer: "5.1", accept: ["5.1"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pattern has nth term t = (5/2)n - 1. What is term 4?",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which expression gives the nth term of the pattern 3, 7, 11, 15, ...?",
    choices: ["t = 4n + 3", "t = 4n - 1", "t = 3n + 4"],
    answer: "t = 4n - 1",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the missing term: -3/4, -1/4, 1/4, ___, 5/4",
    answer: "3/4", accept: ["3/4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A pattern has nth term t = -2n + 15. For which term position n is the term equal to 3?",
    answer: "6", accept: ["n = 6", "6th"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Pattern A grows with rate +1/4 per term. Pattern B grows with rate +0.6 per term. Which grows faster?",
    choices: ["Pattern A", "Pattern B", "They grow at the same rate"],
    answer: "Pattern B",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 2/5, 4/5, 6/5, 8/5, ...? (b) What is term 10?",
    answer: "(a) 2/5 (b) 4", accept: ["2/5; 4", "2/5 and 4", "(a) 2/5 (b) 4"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A pattern has nth term t = 0.5n + 3. What is term 12?",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Jae says term 5 of the pattern 20, 16.5, 13, 9.5, ... is 2.5. (a) Is Jae right? Answer yes or no. (b) Give the correct term 5.",
    answer: "(a) No (b) 6", accept: ["no; 6", "No - 6", "(a) No (b) 6"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
];
