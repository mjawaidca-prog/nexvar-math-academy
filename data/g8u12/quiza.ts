// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U12-probability-events.md (outcome AB-G8-8PR1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U12_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rolling a die and then rolling it again: are the two rolls independent or dependent? Give the reason in one phrase.",
    answer: "Independent", accept: ["Independent - the die is unchanged; the second roll's sample space is identical to the first"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write the sample space for flipping a coin twice, in set notation using ordered pairs.",
    answer: "S = {(H,H), (H,T), (T,H), (T,T)}", accept: ["{(H,H), (H,T), (T,H), (T,T)}"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Two coins are flipped. Find P(two tails).",
    answer: "1/4", accept: ["1/4 (sample space HH, HT, TH, TT; TT is 1 of 4)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped and a six-sided die is rolled. Find P(heads and a 5).",
    answer: "1/12", accept: ["1/12 (coin x die table has 12 cells; (H,5) is 1 cell)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bag holds 5 counters. Two counters are drawn without replacement. How many ordered outcomes are in the sample space?",
    answer: "20", accept: ["20 (5 first-draw outcomes x 4 remaining)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A bag holds 3 red and 2 blue counters (labelled). Two counters are drawn without replacement. Find P(blue on both draws).",
    answer: "1/10", accept: ["1/10 (total outcomes 5 x 4 = 20; blue-blue = 2 x 1 = 2; 2/20 = 1/10)", "2/20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A spinner with 4 equal sections (A, B, C, D) is spun twice. List every outcome in the sample space in which the first spin is A.",
    answer: "(A,A), (A,B), (A,C), (A,D)", accept: ["(A,A), (A,B), (A,C), (A,D) - the 4 outcomes in A's row of the table"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says: \"There are 11 possible sums when two dice are rolled (2, 3, ..., 12), so P(the dice add to 10) = 1/11.\" Find Sam's mistake and give the correct probability.",
    answer: "1/12", accept: ["The 11 sums are not equally likely, so they cannot serve as the counting space. The sample space is the 36 ordered pairs. Pairs summing to 10: (4,6), (5,5), (6,4) - 3 pairs. Correct P = 3/36 = 1/12.", "3/36"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag holds 4 red and 2 blue marbles, all labelled. A marble is drawn, REPLACED, and drawn again. Model the sample space and find P(the two marbles are the same colour). Show your counting.",
    answer: "5/9", accept: ["Total endpoints 6 x 6 = 36. Same colour: red-red = 4 x 4 = 16 endpoints; blue-blue = 2 x 2 = 4 endpoints. Favourable = 20. P = 20/36 = 5/9.", "20/36"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "From a group of 6 students (3 girls and 3 boys), two students are chosen in order for two different roles; no student can hold both roles. Find P(both chosen students are boys).",
    answer: "1/5", accept: ["1/5 (total ordered outcomes 6 x 5 = 30; boy-boy = 3 x 2 = 6; 6/30 = 1/5)", "6/30"],
    hints: ["", "", ""],
  },
];
