// Quiz A - first attempt form
// BC 10-WPM "experimental probability"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCWPMU01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A coin is tossed 25 times and lands on heads 13 times. What is the experimental probability of heads?",
    answer: "13/25", accept: ["13 out of 25", "52%", "0.52"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A spinner is spun 60 times and lands on green 15 times. What is the experimental probability of green, as a percent?",
    answer: "25%", accept: ["25", "0.25", "1/4", "15/60"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A bag holds 2 red counters and 2 blue counters. What is the theoretical probability of drawing red?",
    choices: ["1 out of 4", "1 out of 2", "2 out of 2", "Impossible"], answer: "1 out of 2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In 40 plays of a carnival game, a player won 26 times. What is the experimental probability of winning?",
    answer: "26/40", accept: ["13/20", "65%", "0.65", "26 out of 40"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which is a fair simulation of randomly picking 1 of 4 workers for a weekend shift?",
    choices: ["Ask the manager to choose a favourite", "Pick the tallest worker", "Draw one of 4 identical slips from a hat", "Use the worker who arrives first"], answer: "Draw one of 4 identical slips from a hat",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A quality checker tests 200 parts and finds 6 faulty. What is the experimental probability that a part is faulty?",
    answer: "6/200", accept: ["3/100", "3%", "0.03", "6 out of 200"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Experimental probability is calculated from...",
    choices: ["What should happen in theory", "The first trial only", "Guessing before the experiment", "The results of actually running trials"], answer: "The results of actually running trials",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina rolls a die 12 times and gets three 2s. She says: \"The experimental probability of rolling a 2 is 3/6.\" Find Mina's mistake: what is the correct experimental probability?",
    answer: "3/12", accept: ["1/4", "3 out of 12", "25%", "Mina divided by the number of faces. Experimental probability divides by trials: three 2s in 12 rolls is 3/12."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A spinner is spun 90 times and lands on blue 30 times. How many times did it NOT land on blue?",
    answer: "60", accept: ["60 times"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A coin is tossed 80 times and lands on tails 36 times. What is the experimental probability of tails? (b) What is the theoretical probability of tails?",
    answer: "(a) 36/80 (b) 1/2", accept: ["36/80; 1/2", "9/20; 1/2", "(a) 36/80 = 9/20. (b) 1/2."],
    hints: ["", "", ""],
  },
];
