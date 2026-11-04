// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U01-real-numbers-sets.md (outcome AB-G9-9N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which number is irrational?",
    choices: ["√49", "0.125", "√11", "-3/4"], answer: "√11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Give the smallest set for each: -1, 9/3, 0.75.",
    answer: "-1 -> integers (Z); 9/3 = 3 -> natural numbers (N); 0.75 -> rationals (Q)", accept: ["Z; N; Q", "Integers; naturals; rationals"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "List all elements of {x | x ∈ Z, -3 ≤ x < 2}.",
    answer: "{-3, -2, -1, 0, 1}", accept: ["-3, -2, -1, 0, 1"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is {1, 3, 9} ⊆ {1, 3, 5, 7}? Justify your answer.",
    answer: "No", accept: ["No - 9 ∈ {1, 3, 9} but 9 ∉ {1, 3, 5, 7}; one failing element defeats ⊆"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Let A = {3, 5, 7, 9} and B = {5, 6, 7}. Find A ∪ B and A ∩ B.",
    answer: "A ∪ B = {3, 5, 6, 7, 9}; A ∩ B = {5, 7}", accept: ["{3, 5, 6, 7, 9} and {5, 7}"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Order from least to greatest: 2.1, √5, 7/3.",
    answer: "2.1 < √5 < 7/3", accept: ["2.1, √5, 7/3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A Venn diagram of the number sets shows: the region for N contains 4; the region inside Q but outside Z contains -2/5; the region inside R but outside Q contains √6. Give the smallest set for each of 4, -2/5 and √6.",
    answer: "4 -> natural numbers (N); -2/5 -> rationals (Q); √6 -> irrationals (Q′)", accept: ["N; Q; Q′", "Naturals; rationals; irrationals", "N; Q; Q'"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Aisha says: \"-8 is irrational because it is negative, and negative numbers can't be written as fractions.\" Find Aisha's mistake and classify -8 correctly.",
    answer: "Integer (rational, real)", accept: ["Mistake: negatives CAN be fractions: -8 = -8/1, a ratio of two integers. -8 is an integer (rational, real) - not irrational", "-8 is an integer"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A parts kit uses pin lengths P = {x | x ∈ N, x ≤ 6} (in mm). (a) List P. (b) Is P ⊆ Z? Justify.",
    answer: "(a) P = {1, 2, 3, 4, 5, 6} (b) Yes", accept: ["(a) {1, 2, 3, 4, 5, 6} (b) Yes - every natural number is an integer (N ⊆ Z)", "{1, 2, 3, 4, 5, 6}; yes"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Write the set of odd natural numbers less than 12 in set-builder notation, and list its elements.",
    answer: "{x | x ∈ N, x < 12, x is odd} = {1, 3, 5, 7, 9, 11}", accept: ["{1, 3, 5, 7, 9, 11}"],
    hints: ["", "", ""],
  },
];
