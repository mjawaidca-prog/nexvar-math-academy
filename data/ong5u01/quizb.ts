// Quiz B - parallel retake form
// ON G5 C3.1/C3.2 Coding: conditional statements and other control structures.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code: set score to 0. repeat 2 times: add 9 to score. What is the final value of score?",
    choices: ["11", "18", "9", "2"],
    answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code: set x to 14. if x > 5 then: display 'Big'. else: display 'Small'. What does the code display?",
    answer: "Big", accept: ["big"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set total to 2. repeat 3 times: add 6 to total. What is the final value of total?",
    answer: "20", accept: ["twenty"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which code makes a sprite move forward 2 steps and turn left, 4 times in a row?",
    choices: [
      "repeat 4 times: move forward 2 steps, turn left",
      "repeat 2 times: move forward 4 steps, turn left",
      "move forward 2 steps, turn left",
      "repeat 4 times: turn left only",
    ],
    answer: "repeat 4 times: move forward 2 steps, turn left",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Code: set points to 0. repeat 6 times: add 2 to points. The repeat count is changed from 6 to 4. What is the new final value of points?",
    answer: "8", accept: ["eight"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code: set score to 30. if score > 40 then: display 'Star!'. The code does not display 'Star!'. Which single change makes it display 'Star!'?",
    choices: [
      "Change the threshold from 40 to 50",
      "Change score from 30 to 20",
      "Change the threshold from 40 to 25",
      "Change the message to 'star!' in lowercase",
    ],
    answer: "Change the threshold from 40 to 25",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: set age to 10. if age >= 10 then: display 'Tween'. else: display 'Kid'. What does the code display? (>= means 'greater than or equal to'.)",
    answer: "Tween", accept: ["tween"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 0. repeat 4 times: add 5 to total. if total >= 20 then: add 4 to total. What is the final value of total?",
    answer: "24", accept: ["twenty-four", "twenty four"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What does a repeat block do?",
    choices: [
      "It runs the same steps a set number of times",
      "It checks whether a condition is true",
      "It stores a number in a variable",
      "It displays a message on the screen",
    ],
    answer: "It runs the same steps a set number of times",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Code: set score to 0. repeat 4 times: add 4 to score. This code ends with score equal to 12.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
];
