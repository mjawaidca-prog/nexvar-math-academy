// Quiz B - parallel retake form
// ON G1 C3.1/C3.2 - sequential events; read and alter sequential code.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "When code runs its commands one after another, in order, the events are called...",
    choices: [
      "sequential",
      "backwards",
      "invisible",
    ],
    answer: "sequential",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this code: (1) move forward 4 steps; (2) move forward 2 steps. How many steps does the robot move in total?",
    answer: "6 steps", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A character starts facing up. Follow this code: turn right. Which way is the character facing now: up, right, down, or left?",
    answer: "Right", accept: ["right"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Lena wants code that FIRST washes her hands and THEN dries them. Which code is correct?",
    choices: [
      "dry hands; then wash hands",
      "wash hands; then sing a song",
      "wash hands; then dry hands",
    ],
    answer: "wash hands; then dry hands",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Original code: spin 3 times. The code is altered to: spin 7 times. How many MORE spins does the character make now?",
    answer: "4 more spins", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code: (1) move forward 3 steps; (2) move forward 3 steps. Omar says, 'This code moves the robot 7 steps in total.' Is Omar correct?",
    choices: [
      "Yes - the total is 7 steps",
      "No - the total is 3 steps",
      "No - the total is 6 steps",
    ],
    answer: "No - the total is 6 steps",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Follow this code: (1) hop 4 times; (2) clap 2 times. How many actions happen in total?",
    answer: "6 actions", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot starts facing up and follows this code: (1) move forward 3 steps; (2) turn left; (3) move forward 2 steps. How many steps does the robot move in total? (b) Which way is the robot facing at the end: up, right, down, or left?",
    answer: "(a) 5 steps (b) Left",
    accept: ["5 steps; left", "5 and left"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Changing one command in existing code is called...",
    choices: [
      "guessing the code",
      "altering the code",
      "counting the code",
    ],
    answer: "altering the code",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina wants her robot to move 8 steps in total. Her code is: (1) move forward 5 steps; (2) move forward 2 steps. Mina must change command 2 so the total is 8 steps. Move forward how many steps should command 2 say?",
    answer: "3 steps", accept: ["3", "move forward 3 steps"],
    hints: ["", "", ""],
  },
];
