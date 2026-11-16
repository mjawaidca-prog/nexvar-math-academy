// Quiz A - first attempt form
// ON G3 C3.1/C3.2 - sequential, concurrent, and repeating events.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The command 'repeat 4 times: spin' means...",
    choices: [
      "spin 4 times",
      "spin 1 time, slowly",
      "wait 4 seconds, then spin",
    ],
    answer: "spin 4 times",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 4 times: move forward 2 steps. How many steps are moved in total?",
    answer: "8 steps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 3 times: clap 2 times. How many claps happen in total?",
    answer: "6 claps", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Follow this code: repeat 5 times: move forward 3 steps. How many steps are moved in total?",
    choices: ["8 steps", "15 steps", "5 steps"],
    answer: "15 steps",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 2 steps; (2) repeat 2 times: move forward 3 steps. How many steps are moved in total?",
    answer: "8 steps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "When the flag is clicked, a frog runs 'repeat 2 times: hop 1 time' at the same time as a bird sings 3 notes. How many hops and notes happen altogether?",
    choices: ["5", "2", "6"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: repeat 3 times: move forward 2 steps. The repeat count is altered to 6. How many steps are moved in total now?",
    answer: "12 steps", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 4 times: move forward 3 steps. How many steps are moved in total? (b) To find the total, did you add (4 + 3) or multiply (4 x 3)? Answer 'adding' or 'multiplying'.",
    answer: "(a) 12 steps (b) Multiplying",
    accept: ["12 steps; multiplying", "12 and multiplying"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which code makes a character move 12 steps in total?",
    choices: [
      "repeat 3 times: move forward 4 steps",
      "repeat 4 times: move forward 2 steps",
      "repeat 2 times: move forward 5 steps",
    ],
    answer: "repeat 3 times: move forward 4 steps",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Farah wants her character to move 20 steps in total. Her code is: repeat 4 times: move forward 4 steps (16 steps in total). She must change ONLY the inside command. Move forward how many steps should the inside command say?",
    answer: "5 steps", accept: ["5", "move forward 5 steps"],
    hints: ["", "", ""],
  },
];
