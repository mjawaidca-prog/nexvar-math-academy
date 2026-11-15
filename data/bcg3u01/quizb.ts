// Quiz B - parallel retake form
// BC G3 "likelihood of simulated events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A fair coin is tossed. What is the chance it lands on heads?",
    answer: "1 out of 2", accept: ["50-50", "1/2", "one half", "50%"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "You roll a fair die with faces 1 to 6. What is the chance of rolling a 1?",
    choices: ["1 out of 1", "1 out of 2", "Impossible", "1 out of 6"], answer: "1 out of 6",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A bag holds 2 red marbles and 5 blue marbles. You draw one without looking. Which colour is more likely?",
    answer: "Blue", accept: ["blue"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A spinner has 4 equal parts: 1 part is a star and 3 parts are moons. You spin once. Which symbol is less likely?",
    choices: ["Star", "Moon", "Both the same"], answer: "Star",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A spinner is split into 2 equal halves: DAY and NIGHT. Spinning DAY and spinning NIGHT are: equally likely, or is one more likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which does NOT simulate a probability event?",
    choices: ["Rolling a die", "Tossing a coin", "Asking the teacher which marble you will draw before you draw it"], answer: "Asking the teacher which marble you will draw before you draw it",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A spinner has 3 equal parts and 1 of the parts is red. You spin it 9 times. About how many spins would you expect to land on red?",
    answer: "About 3", accept: ["3", "about 3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says: \"I tossed a coin 4 times and got heads every time, so heads is certain now.\" (a) Is Sofia right? (b) What is the chance of heads on the next toss?",
    answer: "(a) No (b) 1 out of 2", accept: ["no; 1 out of 2", "No and 1 out of 2", "(a) No - past tosses do not change the coin. (b) 1 out of 2."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In 20 draws from a bag (putting the marble back each time), blue came up 9 times. How many times did blue NOT come up?",
    answer: "11", accept: ["11 times"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A bag holds 3 red marbles, 3 blue marbles and 2 green marbles. You draw one without looking. Which colour is less likely? (b) What is the chance of rolling a 4 on a fair die?",
    answer: "(a) Green (b) 1 out of 6", accept: ["green; 1 out of 6", "Green and 1 out of 6"],
    hints: ["", "", ""],
  },
];
