// Quiz A - first attempt form
// BC G3 "likelihood of simulated events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A fair coin is tossed. What is the chance it lands on tails?",
    answer: "1 out of 2", accept: ["50-50", "1/2", "one half", "50%"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "You roll a fair die with faces 1 to 6. What is the chance of rolling a 6?",
    choices: ["6 out of 6", "1 out of 6", "1 out of 2", "Impossible"], answer: "1 out of 6",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A bag holds 4 red marbles and 1 blue marble. You draw one without looking. Which colour is more likely?",
    answer: "Red", accept: ["red"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A spinner has 4 equal parts: 3 parts are green and 1 part is purple. You spin once. Which colour is less likely?",
    choices: ["Green", "Purple", "Both the same"], answer: "Purple",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bag holds 6 red marbles and 6 blue marbles. You draw one without looking. Are the two colours equally likely, or is one more likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which does NOT simulate a probability event?",
    choices: ["Spinning a spinner", "Drawing a marble from a covered bag", "Picking your favourite marble while looking right at it"], answer: "Picking your favourite marble while looking right at it",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A spinner is half blue and half yellow. You spin it 12 times. About how many spins would you expect to land on blue?",
    answer: "About 6", accept: ["6", "about 6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar says: \"Rolling a 2 on a die must be impossible - I rolled 10 times and never got a 2.\" Find Omar's mistake: what is the correct chance of rolling a 2?",
    answer: "1 out of 6", accept: ["1/6", "one out of six", "Omar is wrong. Not rolling a 2 in 10 tries does not make it impossible. The 2 is 1 of 6 equally likely faces, so the chance is 1 out of 6."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A coin was tossed 30 times. It landed on heads 16 times and tails 14 times. What fraction of the tosses landed on tails?",
    answer: "14/30", accept: ["7/15", "14 out of 30"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A bag holds 5 red marbles and 3 blue marbles. You draw one without looking. Which colour is more likely? (b) What is the chance of heads when a fair coin is tossed?",
    answer: "(a) Red (b) 1 out of 2", accept: ["red; 1 out of 2", "Red and 1 out of 2"],
    hints: ["", "", ""],
  },
];
