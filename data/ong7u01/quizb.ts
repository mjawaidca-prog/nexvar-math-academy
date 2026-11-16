// Quiz B - parallel retake form
// ON G7 C3.1/C3.2 Coding: defined counts and sub-programs.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to call a sub-program?",
    choices: [
      "To run its steps by using its name",
      "To delete its definition",
      "To give a variable a new value",
      "To check whether a condition is true",
    ],
    answer: "To run its steps by using its name",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Define addStar: add 7 to score. Main code: set score to 0. repeat 3 times: call addStar. What is the final value of score?",
    answer: "21", accept: ["twenty-one", "twenty one"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set moves to 0. repeat 4 times: repeat 2 times: add 1 to moves. What is the final value of moves?",
    answer: "8", accept: ["eight"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Define glide: move forward 5 steps. Main code: repeat 3 times: call glide. How many steps forward does the sprite move in total?",
    choices: ["5 steps", "8 steps", "15 steps", "3 steps"],
    answer: "15 steps",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Define addCoin: add 6 to coins. Main code: set coins to 0. repeat 4 times: call addCoin. The call count is changed from 4 to 2. What is the new final value of coins?",
    answer: "12", accept: ["twelve"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Original code writes the steps 'add 9 to score' on 2 separate lines in the main code. Altered code defines them once as addNine and calls addNine 2 times. What is the effect?",
    choices: [
      "The outcome changes from 18 to 9, and the code is less efficient",
      "The outcome is the same, and the code is more efficient because the steps are written once",
      "The outcome changes from 9 to 18, and the code is more efficient",
      "The altered code adds 9 nine times",
    ],
    answer: "The outcome is the same, and the code is more efficient because the steps are written once",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Define fill: add 150 to millilitres. Main code: set millilitres to 0. repeat 3 times: call fill. What is the final value of millilitres?",
    answer: "450", accept: ["four hundred fifty"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Define addGem: add 9 to gems. Main code: set gems to 0. repeat 2 times: call addGem. if gems >= 15 then: add 6 to gems. What is the final value of gems?",
    answer: "24", accept: ["twenty-four", "twenty four"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Why does changing a sub-program's definition change the whole program's outcome?",
    choices: [
      "Because every call runs the changed steps",
      "Because definitions are checked by an if statement",
      "Because the main code is deleted",
      "Because the defined count always doubles",
    ],
    answer: "Because every call runs the changed steps",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Define addPoint: add 4 to score. Main code: set score to 0. repeat 5 times: call addPoint. If the definition is changed so addPoint adds 5 instead of 4, the final score increases by 5.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
