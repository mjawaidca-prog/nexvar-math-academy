// Quiz A - first attempt form
// ON G1 C3.1/C3.2 - sequential events; read and alter sequential code.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Sequential events are events that...",
    choices: [
      "happen one after another, in order",
      "all happen at the same time",
      "never happen at all",
    ],
    answer: "happen one after another, in order",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: (1) move forward 3 steps; (2) move forward 2 steps. How many steps does the robot move in total?",
    answer: "5 steps", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A character starts facing up. Follow this code: turn left. Which way is the character facing now: up, right, down, or left?",
    answer: "Left", accept: ["left"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Tomas wants code that FIRST picks up a ball and THEN throws it. Which code is correct?",
    choices: [
      "throw the ball; then pick up the ball",
      "pick up the ball; then throw the ball",
      "pick up the ball; then drop the ball",
    ],
    answer: "pick up the ball; then throw the ball",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Original code: jump 2 times. The code is altered to: jump 5 times. How many MORE jumps does the character make now?",
    answer: "3 more jumps", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code: (1) move forward 2 steps; (2) move forward 2 steps. Sara says, 'This code moves the robot 5 steps in total.' Is Sara correct?",
    choices: [
      "Yes - the total is 5 steps",
      "No - the total is 4 steps",
      "No - the total is 2 steps",
    ],
    answer: "No - the total is 4 steps",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Follow this code: (1) clap 3 times; (2) spin 2 times. How many actions happen in total?",
    answer: "5 actions", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot starts facing up and follows this code: (1) move forward 2 steps; (2) turn right; (3) move forward 3 steps. How many steps does the robot move in total? (b) Which way is the robot facing at the end: up, right, down, or left?",
    answer: "(a) 5 steps (b) Right",
    accept: ["5 steps; right", "5 and right"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "To alter code means to...",
    choices: [
      "change part of the code",
      "read the code silently",
      "forget the code",
    ],
    answer: "change part of the code",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi wants his robot to move 6 steps in total. His code is: (1) move forward 4 steps; (2) move forward 1 step. Ravi must change command 2 so the total is 6 steps. Move forward how many steps should command 2 say?",
    answer: "2 steps", accept: ["2", "move forward 2 steps"],
    hints: ["", "", ""],
  },
];
