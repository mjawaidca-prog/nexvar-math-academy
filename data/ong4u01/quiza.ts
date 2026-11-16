// Quiz A - first attempt form
// ON G4 C3.1/C3.2 - sequential, concurrent, repeating, and nested events.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Nested events in code means...",
    choices: [
      "a loop placed inside another loop",
      "two events at the same time",
      "events in a line, one after another",
    ],
    answer: "a loop placed inside another loop",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 3 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "6 steps", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 2 times: [ repeat 4 times: clap 1 time ]. How many claps happen in total?",
    answer: "8 claps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Follow this code: repeat 5 times: [ repeat 2 times: draw a line ]. How many lines are drawn in total?",
    choices: ["7 lines", "10 lines", "25 lines"],
    answer: "10 lines",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 1 step; (2) repeat 2 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "5 steps", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which code moves a character exactly 9 steps in total?",
    choices: [
      "repeat 3 times: [ repeat 3 times: move forward 1 step ]",
      "repeat 2 times: [ repeat 3 times: move forward 1 step ]",
      "repeat 4 times: [ repeat 2 times: move forward 1 step ]",
    ],
    answer: "repeat 3 times: [ repeat 3 times: move forward 1 step ]",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Original code: repeat 2 times: [ repeat 3 times: move forward 1 step ]. The OUTER repeat count is altered to 4. How many steps are moved in total now?",
    answer: "12 steps", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 4 times: [ repeat 2 times: jump 1 time ]. How many jumps happen in total? (b) How many jumps happen each time the outer loop runs once?",
    answer: "(a) 8 jumps (b) 2 jumps",
    accept: ["8 jumps; 2 jumps", "8 and 2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Code: repeat 6 times: [ repeat 2 times: spin ]. How many times does the inner loop START (once for each outer run)?",
    choices: ["2 times", "6 times", "12 times"],
    answer: "6 times",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara wants her nested code to move a character 18 steps in total. Her code is: repeat 3 times: [ repeat 2 times: move forward 1 step ] (6 steps in total). She must change ONLY the inner repeat count. What should the inner repeat count be?",
    answer: "6", accept: ["6 times", "repeat 6 times"],
    hints: ["", "", ""],
  },
];
