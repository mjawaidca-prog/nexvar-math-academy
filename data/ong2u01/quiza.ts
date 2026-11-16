// Quiz A - first attempt form
// ON G2 C3.1/C3.2 - sequential and concurrent events; read and alter code.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Concurrent events are events that...",
    choices: [
      "happen at the same time",
      "happen one after another",
      "happen only on weekends",
    ],
    answer: "happen at the same time",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Follow this sequential code: (1) move 5 steps; (2) move 2 steps. How many steps are moved in total?",
    answer: "7 steps", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "When the flag is clicked, two characters start together. A frog moves 4 steps and a duck moves 3 steps. How many steps do they move altogether?",
    answer: "7 steps", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of events is sequential?",
    choices: [
      "A drum beats while a dancer spins",
      "First the door opens, then Sam walks in",
      "Music plays while lights flash",
    ],
    answer: "First the door opens, then Sam walks in",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Original code: a character hops 3 times. The code is altered to: the character hops 8 times. How many MORE hops are there now?",
    answer: "5 more hops", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Dev says, 'Events that happen at the same time are called sequential events.' Is Dev correct?",
    choices: [
      "Yes - same time means sequential",
      "No - events at the same time are concurrent",
      "Yes - both words mean the same time",
    ],
    answer: "No - events at the same time are concurrent",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A fish follows sequential code: (1) swim 7 steps; (2) swim 2 steps. Bubbles rise at the same time. How many steps does the fish swim in total?",
    answer: "9 steps", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot follows sequential code: (1) move 4 steps; (2) move 4 steps. How many steps does the robot move in total? (b) A bell rings at the same time as the robot moves. Are the robot's moves and the bell sequential or concurrent?",
    answer: "(a) 8 steps (b) Concurrent",
    accept: ["8 steps; concurrent", "8 and concurrent"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Altering code means...",
    choices: [
      "changing part of the code",
      "running the code twice",
      "drawing a picture of the code",
    ],
    answer: "changing part of the code",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Aisha wants her cat to move 10 steps in total. Cat code: (1) move 6 steps; (2) move 2 steps. Aisha must change command 2 so the total is 10 steps. Move how many steps should command 2 say?",
    answer: "4 steps", accept: ["4", "move 4 steps"],
    hints: ["", "", ""],
  },
];
