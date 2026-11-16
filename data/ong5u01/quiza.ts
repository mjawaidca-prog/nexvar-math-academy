// Quiz A - first attempt form
// ON G5 C3.1/C3.2 Coding: conditional statements and other control structures.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code: set score to 0. repeat 4 times: add 3 to score. What is the final value of score?",
    choices: ["7", "12", "3", "4"],
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code: set x to 3. if x > 5 then: display 'Big'. else: display 'Small'. What does the code display?",
    answer: "Small", accept: ["small"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set total to 5. repeat 2 times: add 4 to total. What is the final value of total?",
    answer: "13", accept: ["thirteen"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which code makes a sprite move forward 1 step and turn right, 3 times in a row?",
    choices: [
      "repeat 3 times: move forward 1 step, turn right",
      "repeat 3 times: move forward 3 steps",
      "move forward 1 step, turn right",
      "repeat 1 time: move forward 1 step, turn right 3 times",
    ],
    answer: "repeat 3 times: move forward 1 step, turn right",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Code: set points to 0. repeat 3 times: add 5 to points. The repeat count is changed from 3 to 5. What is the new final value of points?",
    answer: "25", accept: ["twenty-five", "twenty five"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code: set score to 18. if score > 20 then: display 'Win!'. The code does not display 'Win!'. Which single change makes it display 'Win!'?",
    choices: [
      "Change the threshold from 20 to 25",
      "Change the threshold from 20 to 10",
      "Change the message to 'win!' in lowercase",
      "Change score from 18 to 12",
    ],
    answer: "Change the threshold from 20 to 10",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: set age to 11. if age >= 10 then: display 'Tween'. else: display 'Kid'. What does the code display? (>= means 'greater than or equal to'.)",
    answer: "Tween", accept: ["tween"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 0. repeat 3 times: add 7 to total. if total > 20 then: add 3 to total. What is the final value of total?",
    answer: "24", accept: ["twenty-four", "twenty four"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What is a conditional statement?",
    choices: [
      "Code that runs only when its condition is true",
      "Code that repeats forever",
      "A name for a variable",
      "A message the code displays",
    ],
    answer: "Code that runs only when its condition is true",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Code: set score to 0. repeat 5 times: add 2 to score. This code ends with score equal to 10.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
