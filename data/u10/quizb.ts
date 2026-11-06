// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/U10-QUIZ-A-and-B.md (outcome AB-MAT6-S1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A coin was tossed 40 times: tails came up 22 times and heads came up 18 times. a) What is the frequency of heads? b) What is the relative frequency of tails, in simplest form?",
    answer: "(a) 18 (b) 11/20", accept: ["18; 11/20", "(a) 18 (b) 22/40 = 11/20"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In 36 spins, a spinner landed on purple 12 times. What is the relative frequency of purple, in simplest form?",
    answer: "1/3", accept: ["12/36"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "0.8 written as a percent is:",
    choices: ["8%", "0.8%", "80%", "800%"],
    answer: "80%",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A spinner has 10 equal sectors, and 5 of them show a moon. What is the likelihood of landing on a moon, in simplest form?",
    answer: "1/2", accept: ["5/10", "0.5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a survey of 50 students, 35 said they take the bus to school. What percent of the students take the bus?",
    answer: "70%", accept: ["70"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A batter's relative frequency of getting a hit is 2/5. In his next 50 at-bats, about how many hits will he get?",
    answer: "About 20", accept: ["20", "About 20 hits"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A relative frequency calculated from only 12 trials is best described as:",
    choices: [
      "A very trustworthy estimate",
      "A rough estimate - too few trials to trust it much",
      "An exact value",
      "Always wrong",
    ],
    answer: "A rough estimate - too few trials to trust it much",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion chain",
    question: "An outcome occurred 14 times in 20 trials. Write its relative frequency as a fraction in simplest form, as a decimal, and as a percent.",
    answer: "7/10 = 0.7 = 70%", accept: ["14/20 = 7/10 = 0.7 = 70%", "7/10, 0.7, 70%"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - prediction",
    question: "In 90 draws from a bag (counter replaced each time), a green counter was drawn 30 times. Predict how many green counters will be drawn in the next 300 draws.",
    answer: "About 100", accept: ["100"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A spinner labelled North, East, and West was spun 60 times: North 15 times, East 25 times, West 20 times. a) Find the relative frequency of East, in simplest form. b) Show that the three relative frequencies add to 1.",
    answer: "5/12; they add to 1", accept: ["25/60", "5/12; they add to 1", "5/12 (1/4 + 5/12 + 1/3 = 1)"],
    hints: ["", "", ""],
  },
];
