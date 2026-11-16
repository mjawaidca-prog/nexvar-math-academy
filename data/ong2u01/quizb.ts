// Quiz B - parallel retake form
// ON G2 C3.1/C3.2 - sequential and concurrent events; read and alter code.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Events that happen at the same time are called...",
    choices: [
      "concurrent events",
      "sequential events",
      "finished events",
    ],
    answer: "concurrent events",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this sequential code: (1) move 3 steps; (2) move 6 steps. How many steps are moved in total?",
    answer: "9 steps", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "When the flag is clicked, two characters start together. A crab moves 5 steps and a snail moves 3 steps. How many steps do they move altogether?",
    answer: "8 steps", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of events is sequential?",
    choices: [
      "A bell rings while a flag waves",
      "Music plays while a cat dances",
      "First the egg cracks, then the chick comes out",
    ],
    answer: "First the egg cracks, then the chick comes out",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Original code: a character spins 2 times. The code is altered to: the character spins 6 times. How many MORE spins are there now?",
    answer: "4 more spins", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Ruth says, 'Music playing while a dancer spins is an example of concurrent events.' Is Ruth correct?",
    choices: [
      "Yes - the music and the spinning happen at the same time",
      "No - the music must finish before the spinning starts",
      "No - concurrent means one after another",
    ],
    answer: "Yes - the music and the spinning happen at the same time",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A bird follows sequential code: (1) fly 5 steps; (2) fly 4 steps. A kite rises at the same time. How many steps does the bird fly in total?",
    answer: "9 steps", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot follows sequential code: (1) move 3 steps; (2) move 5 steps. How many steps does the robot move in total? (b) Music plays at the same time as the robot moves. Are the robot's moves and the music sequential or concurrent?",
    answer: "(a) 8 steps (b) Concurrent",
    accept: ["8 steps; concurrent", "8 and concurrent"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Changing a number inside an existing command is an example of...",
    choices: [
      "altering the code",
      "deleting the whole program",
      "ignoring the code",
    ],
    answer: "altering the code",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Bilal wants his robot to move 9 steps in total. Robot code: (1) move 4 steps; (2) move 3 steps. Bilal must change command 2 so the total is 9 steps. Move how many steps should command 2 say?",
    answer: "5 steps", accept: ["5", "move 5 steps"],
    hints: ["", "", ""],
  },
];
