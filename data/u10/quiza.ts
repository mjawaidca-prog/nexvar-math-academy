// Quiz A - first attempt form
// Transcribed from curriculum/content/U10-QUIZ-A-and-B.md (outcome AB-MAT6-S1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A die was rolled 30 times: the number 5 came up 7 times and the number 2 came up 4 times. a) What is the frequency of rolling a 2? b) What is the relative frequency of rolling a 5, in simplest form?",
    answer: "(a) 4 (b) 7/30", accept: ["4; 7/30", "(a) 4 (b) 7/30"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In 45 draws from a bag (the counter was replaced each time), a striped counter was drawn 9 times. What is the relative frequency of drawing a striped counter, in simplest form?",
    answer: "1/5", accept: ["9/45", "0.2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "0.35 written as a percent is:",
    choices: ["3.5%", "35%", "0.35%", "350%"],
    answer: "35%",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A spinner has 6 equal sectors, and 2 of them show a star. What is the likelihood of landing on a star, in simplest form?",
    answer: "1/3", accept: ["2/6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a survey of 25 students, 15 said they have a pet. What percent of the students have a pet?",
    answer: "60%", accept: ["60"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A player's free-throw relative frequency is 3/10. In her next 50 shots, about how many will she make?",
    answer: "About 15", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which experiment gives the most trustworthy estimate of a spinner's true likelihoods?",
    choices: ["5 spins", "50 spins", "500 spins", "All three are equally trustworthy"],
    answer: "500 spins",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion chain",
    question: "An outcome occurred 18 times in 24 trials. Write its relative frequency as a fraction in simplest form, as a decimal, and as a percent.",
    answer: "3/4 = 0.75 = 75%", accept: ["18/24 = 3/4 = 0.75 = 75%", "3/4, 0.75, 75%"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - prediction",
    question: "In 60 spins, a spinner landed on red 15 times. Predict how many times it will land on red in the next 200 spins.",
    answer: "About 50", accept: ["50"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A counter was drawn from a bag (and replaced each time) 80 times in total: red 32 times, blue 28 times, green 20 times. a) Find the relative frequency of blue, in simplest form. b) Show that the three relative frequencies add to 1.",
    answer: "7/20; they add to 1", accept: ["28/80", "7/20; they add to 1", "7/20 (2/5 + 7/20 + 1/4 = 1)"],
    hints: ["", "", ""],
  },
];
