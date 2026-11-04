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
    answer: "1/3", accept: ["2/6", "0.33"],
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
    question: "A coin is flipped and a six-sided die is rolled. How many combined outcomes are in the sample space?",
    answer: "12", accept: ["12 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "List the complete sample space for flipping two coins.",
    answer: "HH, HT, TH, TT", accept: ["(H,H), (H,T), (T,H), (T,T)", "HH, HT, TH, TT - 4 outcomes"],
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
    question: "Two dice are rolled. Find P(the dice add to 12).",
    answer: "1/36",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - sample space",
    question: "List the complete sample space for flipping a coin and spinning a spinner with 3 equal sections labelled A, B, C.",
    answer: "(H,A), (H,B), (H,C), (T,A), (T,B), (T,C)",
    accept: ["(H, A), (H, B), (H, C), (T, A), (T, B), (T, C)", "(H,A), (H,B), (H,C), (T,A), (T,B), (T,C) - 6 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - theoretical probability",
    question: "Two coins are flipped. Find P(exactly one head).",
    answer: "1/2", accept: ["50%", "2/4", "0.5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A spinner with 4 equal sections is spun 40 times. Section B comes up 12 times. Find the experimental P(B) as a percent.",
    answer: "30%", accept: ["12/40", "3/10", "0.3", "30"],
    hints: ["", "", ""],
  },
];
