// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U10-QUIZ-A-and-B.md (outcomes AB-G7-SP4/SP5/SP6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bag holds 5 red marbles and 5 blue marbles. A marble is drawn at random. Express P(red) as a percent.",
    answer: "50%", accept: ["5/10", "1/2", "0.5", "50"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A six-sided die is rolled. Find P(rolling a number greater than 4).",
    answer: "1/3", accept: ["2/6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The fraction 3/4 expressed as a percent is:",
    choices: ["34%", "75%", "43%", "7.5%"], answer: "75%",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped and a spinner with 5 equal sections is spun. How many combined outcomes are in the sample space?",
    answer: "10", accept: ["10 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "List the complete sample space for rolling a die with faces labelled 1 and 2 only (a two-sided die) and flipping a coin.",
    answer: "(1,H), (1,T), (2,H), (2,T)", accept: ["(1, H), (1, T), (2, H), (2, T)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A spinner with 3 equal sections is spun twice. The size of the sample space is:",
    choices: ["6", "9", "3", "12"], answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 10).",
    answer: "1/12", accept: ["3/36"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - sample space",
    question: "List the complete sample space for flipping a coin and spinning a spinner with 4 equal sections labelled A, B, C, D.",
    answer: "(H,A), (H,B), (H,C), (H,D), (T,A), (T,B), (T,C), (T,D)",
    accept: ["(H, A), (H, B), (H, C), (H, D), (T, A), (T, B), (T, C), (T, D)", "(H,A), (H,B), (H,C), (H,D), (T,A), (T,B), (T,C), (T,D) - 8 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - theoretical probability",
    question: "A coin is flipped and a six-sided die is rolled. Find P(heads and a number greater than 4).",
    answer: "1/6", accept: ["2/12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A spinner with 5 equal sections is spun 50 times. Section B comes up 8 times. Find the experimental P(B) as a percent.",
    answer: "16%", accept: ["8/50", "4/25", "0.16", "16"],
    hints: ["", "", ""],
  },
];
