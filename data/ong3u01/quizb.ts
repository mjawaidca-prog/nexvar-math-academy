// Quiz B - parallel retake form
// ON G3 C3.1/C3.2 - sequential, concurrent, and repeating events.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A repeat loop does what?",
    choices: [
      "It runs the commands inside it a set number of times",
      "It deletes the commands inside it",
      "It runs each command exactly once, ever",
    ],
    answer: "It runs the commands inside it a set number of times",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 3 times: move forward 4 steps. How many steps are moved in total?",
    answer: "12 steps", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 5 times: stomp 2 times. How many stomps happen in total?",
    answer: "10 stomps", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Follow this code: repeat 2 times: move forward 6 steps. How many steps are moved in total?",
    choices: ["8 steps", "3 steps", "12 steps"],
    answer: "12 steps",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 3 steps; (2) repeat 3 times: move forward 2 steps. How many steps are moved in total?",
    answer: "9 steps", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "When the flag is clicked, a cat runs 'repeat 3 times: spin 1 time' at the same time as a drum beats 2 times. How many spins and beats happen altogether?",
    choices: ["6", "5", "3"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: repeat 5 times: move forward 2 steps. The inside command is altered to 'move forward 3 steps'. How many steps are moved in total now?",
    answer: "15 steps", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 5 times: move forward 2 steps. How many steps are moved in total? (b) To find the total, did you add (5 + 2) or multiply (5 x 2)? Answer 'adding' or 'multiplying'.",
    answer: "(a) 10 steps (b) Multiplying",
    accept: ["10 steps; multiplying", "10 and multiplying"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which code makes a character move 18 steps in total?",
    choices: [
      "repeat 6 times: move forward 2 steps",
      "repeat 6 times: move forward 3 steps",
      "repeat 3 times: move forward 3 steps",
    ],
    answer: "repeat 6 times: move forward 3 steps",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen wants his character to move 24 steps in total. His code is: repeat 4 times: move forward 5 steps (20 steps in total). He must change ONLY the inside command. Move forward how many steps should the inside command say?",
    answer: "6 steps", accept: ["6", "move forward 6 steps"],
    hints: ["", "", ""],
  },
];
