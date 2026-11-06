// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U09-probability-events.md (outcome AB-G9-9PR1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One roll of a die. Let A = odd numbers and B = numbers greater than 4. List A ∩ B and A ∪ B.",
    answer: "A ∩ B = {5}; A ∪ B = {1, 3, 5, 6}", accept: ["{5}; {1, 3, 5, 6}"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "One roll of a die. Let A = prime numbers and B = multiples of 3. Are A and B mutually exclusive? Justify your answer.",
    answer: "No - 3 is in both A and B", accept: ["No - A = {2, 3, 5} and B = {3, 6}; the outcome 3 belongs to both, so A ∩ B = {3} ≠ ∅ - they can occur together", "No - 3 is in both A and B"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The intersection A ∩ B is the set of outcomes that are:",
    choices: ["in A, in B, or in both", "in neither A nor B", "in A only", "in both A and B"], answer: "in both A and B",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A survey of 45 students finds: 25 play an instrument, 18 sing in the choir, and 9 do both. How many students do neither?",
    answer: "11", accept: ["11 students"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "If P(B) = 0.62, find P(B^c).",
    answer: "0.38",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A set of 20 cards is numbered 1 to 20. One card is drawn at random. Let A = the card is a multiple of 3 and B = the card is a multiple of 10. Using the addition rule for mutually exclusive events, find P(A ∪ B). (First confirm the events are mutually exclusive.)",
    answer: "2/5", accept: ["8/20 = 2/5", "8/20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "In a class of 36 students, 21 take French, 17 take Spanish, and 7 take both. A student is chosen at random. Find P(French or Spanish).",
    answer: "31/36",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A spinner has 10 equal sections numbered 1 to 10. Let A = multiples of 2 and B = multiples of 5. Eli writes: \"P(A or B) = P(A) + P(B) = 5/10 + 2/10 = 7/10.\" Find his error and give the correct probability.",
    answer: "3/5", accept: ["Eli added without repairing a double count. The section 10 is a multiple of both 2 and 5, so A ∩ B = {10} and P(A ∩ B) = 1/10 was counted twice. Correct: P(A ∪ B) = 5/10 + 2/10 - 1/10 = 6/10 = 3/5.", "6/10 = 3/5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A library surveys 80 students: 47 borrowed a novel in the past month, 38 borrowed a non-fiction book, and 22 borrowed both. A student is chosen at random. Find P(novel or non-fiction) and P(neither).",
    answer: "P(novel or non-fiction) = 63/80; P(neither) = 17/80", accept: ["63/80; 17/80"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Given P(A) = 2/5, P(B) = 1/2 and P(A ∩ B) = 1/5: (a) find P(A ∪ B); (b) find P(neither A nor B); (c) are A and B mutually exclusive? How do you know?",
    answer: "(a) 7/10 (b) 3/10 (c) No - P(A ∩ B) = 1/5 ≠ 0", accept: ["7/10; 3/10; No", "(a) 7/10 (b) 3/10 (c) No - P(A ∩ B) = 1/5 ≠ 0"],
    hints: ["", "", ""],
  },
];
