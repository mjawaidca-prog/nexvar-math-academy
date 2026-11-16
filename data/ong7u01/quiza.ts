// Quiz A - first attempt form
// ON G7 C3.1/C3.2 Coding: defined counts and sub-programs.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a defined count?",
    choices: [
      "A number of repetitions fixed in the code in advance",
      "A value the user types while the code runs",
      "The final total a program displays",
      "A name given to a sub-program",
    ],
    answer: "A number of repetitions fixed in the code in advance",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Define addStar: add 4 to score. Main code: set score to 0. repeat 5 times: call addStar. What is the final value of score?",
    answer: "20", accept: ["twenty"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set moves to 0. repeat 2 times: repeat 4 times: add 1 to moves. What is the final value of moves?",
    answer: "8", accept: ["eight"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Define hop: move forward 3 steps. Main code: repeat 2 times: call hop. How many steps forward does the sprite move in total?",
    choices: ["3 steps", "5 steps", "6 steps", "9 steps"],
    answer: "6 steps",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Define addCoin: add 8 to coins. Main code: set coins to 0. repeat 3 times: call addCoin. The definition is changed so addCoin adds 10 instead of 8. What is the new final value of coins?",
    answer: "30", accept: ["thirty"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Original code writes the steps 'move forward 1 step, turn left' on 3 separate lines in the main code. Altered code defines them once as turnStep and calls turnStep 3 times. What is the effect?",
    choices: [
      "The outcome changes and the code is less efficient",
      "The sprite follows a different path in the altered code",
      "The outcome is the same, and the code is more efficient because the steps are written once",
      "The altered code runs the steps 9 times",
    ],
    answer: "The outcome is the same, and the code is more efficient because the steps are written once",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Define pour: add 200 to millilitres. Main code: set millilitres to 0. repeat 4 times: call pour. What is the final value of millilitres?",
    answer: "800", accept: ["eight hundred"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Define addGem: add 6 to gems. Main code: set gems to 0. repeat 3 times: call addGem. if gems >= 18 then: add 2 to gems. What is the final value of gems?",
    answer: "20", accept: ["twenty"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In the code 'repeat 7 times: call flash', what does the 7 control?",
    choices: [
      "How many steps are inside flash",
      "How many times flash is called",
      "The size of each flash",
      "Whether flash runs at all",
    ],
    answer: "How many times flash is called",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Define addPoint: add 2 to score. Main code: set score to 0. repeat 6 times: call addPoint. This code ends with score equal to 14.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
];
