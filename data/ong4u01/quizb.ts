// Quiz B - parallel retake form
// ON G4 C3.1/C3.2 - sequential, concurrent, repeating, and nested events.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A loop that sits inside another loop is an example of...",
    choices: [
      "nested events",
      "concurrent events",
      "sequential events",
    ],
    answer: "nested events",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 4 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "8 steps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 3 times: [ repeat 3 times: stomp 1 time ]. How many stomps happen in total?",
    answer: "9 stomps", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Follow this code: repeat 3 times: [ repeat 4 times: draw a star ]. How many stars are drawn in total?",
    choices: ["7 stars", "9 stars", "12 stars"],
    answer: "12 stars",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 2 steps; (2) repeat 3 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "8 steps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which code moves a character exactly 8 steps in total?",
    choices: [
      "repeat 2 times: [ repeat 4 times: move forward 1 step ]",
      "repeat 3 times: [ repeat 2 times: move forward 1 step ]",
      "repeat 2 times: [ repeat 2 times: move forward 1 step ]",
    ],
    answer: "repeat 2 times: [ repeat 4 times: move forward 1 step ]",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Original code: repeat 2 times: [ repeat 3 times: move forward 1 step ]. The INNER repeat count is altered to 5. How many steps are moved in total now?",
    answer: "10 steps", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 3 times: [ repeat 3 times: spin 1 time ]. How many spins happen in total? (b) How many spins happen each time the outer loop runs once?",
    answer: "(a) 9 spins (b) 3 spins",
    accept: ["9 spins; 3 spins", "9 and 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Code: repeat 4 times: [ repeat 3 times: hop ]. How many times does the inner loop START (once for each outer run)?",
    choices: ["3 times", "4 times", "12 times"],
    answer: "4 times",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Yusuf wants his nested code to move a character 20 steps in total. His code is: repeat 2 times: [ repeat 5 times: move forward 1 step ] (10 steps in total). He must change ONLY the outer repeat count. What should the outer repeat count be?",
    answer: "4", accept: ["4 times", "repeat 4 times"],
    hints: ["", "", ""],
  },
];
