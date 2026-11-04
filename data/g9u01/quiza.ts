// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U01-real-numbers-sets.md (outcome AB-G9-9N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which number is irrational?",
    choices: ["0.45", "√12", "-5/2", "√36"], answer: "√12",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Give the smallest set for each: 0, -7, 2/3.",
    answer: "0 -> whole numbers; -7 -> integers (Z); 2/3 -> rationals (Q)", accept: ["Whole; integers; rationals", "0: whole, -7: Z, 2/3: Q"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "List all elements of {x | x ∈ N, 3 < x < 9}.",
    answer: "{4, 5, 6, 7, 8}", accept: ["4, 5, 6, 7, 8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is {4, 8} ⊆ {2, 4, 6, 8, 10}? Justify your answer.",
    answer: "Yes", accept: ["Yes - 4 ∈ {2, 4, 6, 8, 10} and 8 ∈ {2, 4, 6, 8, 10}; every element passes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Let A = {1, 2, 4, 8} and B = {2, 4, 6}. Find A ∪ B and A ∩ B.",
    answer: "A ∪ B = {1, 2, 4, 6, 8}; A ∩ B = {2, 4}", accept: ["{1, 2, 4, 6, 8} and {2, 4}"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Order from least to greatest: 4/3, √2, 1.45.",
    answer: "4/3 < √2 < 1.45", accept: ["4/3, √2, 1.45"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A Venn diagram of the number sets shows: the region for Z contains -3 and 5; the region inside Q but outside Z contains 1/2; the region inside R but outside Q contains π. Give the smallest set for each of -3, 1/2 and π.",
    answer: "-3 -> integers (Z); 1/2 -> rationals (Q); π -> irrationals (Q′)", accept: ["Z; Q; Q′", "Integers; rationals; irrationals", "Z; Q; Q'"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah says: \"√20 is rational because 20 is a whole number.\" Find Noah's mistake and give the correct classification of √20.",
    answer: "Irrational", accept: ["Mistake: Noah classified by the number under the root; what matters is whether the root itself has an exact value. 20 is not a perfect square, so √20 is irrational", "√20 is irrational"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The set T = {x | x ∈ Z, -5 ≤ x < 3} lists the possible overnight temperatures (in °C) in a forecast model. List T, and state how many elements it has.",
    answer: "T = {-5, -4, -3, -2, -1, 0, 1, 2}; 8 elements", accept: ["{-5, -4, -3, -2, -1, 0, 1, 2}, 8", "T = {-5, -4, -3, -2, -1, 0, 1, 2} - 8 elements"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Write the set of even integers strictly between -4 and 6 in set-builder notation, and list its elements.",
    answer: "{x | -4 < x < 6, x ∈ Z, x is even} = {-2, 0, 2, 4}", accept: ["{-2, 0, 2, 4}", "{x | x ∈ Z, -4 < x < 6, x even} = {-2, 0, 2, 4}"],
    hints: ["", "", ""],
  },
];
