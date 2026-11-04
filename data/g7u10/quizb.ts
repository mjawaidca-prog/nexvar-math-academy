// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U10-QUIZ-A-and-B.md (outcomes AB-G7-SP4/SP5/SP6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bag holds 6 white counters and 4 black counters. A counter is drawn at random. Express P(black) as a percent.",
    answer: "40%", accept: ["4/10", "2/5", "0.4", "40"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A six-sided die is rolled. Find P(rolling an even number).",
    answer: "1/2", accept: ["3/6", "50%", "0.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The fraction 1/5 expressed as a percent is:",
    choices: ["15%", "5%", "20%", "51%"], answer: "20%",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A six-sided die is rolled and a spinner with 4 equal sections is spun. How many combined outcomes are in the sample space?",
    answer: "24", accept: ["24 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A spinner has 2 sections labelled Yes and No. It is spun twice. List the complete sample space.",
    answer: "(Yes,Yes), (Yes,No), (No,Yes), (No,No)",
    accept: ["(Yes, Yes), (Yes, No), (No, Yes), (No, No)", "(Yes,Yes), (Yes,No), (No,Yes), (No,No) - 4 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Two dice are rolled. The size of the sample space is:",
    choices: ["12", "36", "11", "6"], answer: "36",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 11).",
    answer: "1/18", accept: ["2/36"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - sample space",
    question: "List the complete sample space for spinning a spinner with 3 equal sections labelled X, Y, Z and flipping a coin.",
    answer: "(X,H), (X,T), (Y,H), (Y,T), (Z,H), (Z,T)",
    accept: ["(X, H), (X, T), (Y, H), (Y, T), (Z, H), (Z, T)", "(X,H), (X,T), (Y,H), (Y,T), (Z,H), (Z,T) - 6 outcomes"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - theoretical probability",
    question: "A coin is flipped and a six-sided die is rolled. Find P(heads and an even number).",
    answer: "1/4", accept: ["3/12", "25%", "0.25"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A coin is flipped 50 times. Heads comes up 23 times. Find the experimental P(heads) as a percent.",
    answer: "46%", accept: ["23/50", "0.46", "46"],
    hints: ["", "", ""],
  },
];
