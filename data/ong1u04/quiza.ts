// Quiz A - first attempt form
// ON G1 E1.5 directions and positions. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG1U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You are facing the window. Your teacher says, 'Take 3 steps forward.' Which way do you move?",
    choices: ["Toward the window", "Away from the window", "To the side only"],
    answer: "Toward the window",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Start at the mat. Take 5 steps forward, then take 2 more steps forward. How many steps do you take in all?",
    answer: "7 steps", accept: ["7", "seven steps", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A hat is on a hook high on the wall. A boot is on the floor under the hook. Where is the boot compared to the hat?",
    choices: ["Above the hat", "Below the hat", "Inside the hat"],
    answer: "Below the hat",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Three books stand in a row in this order: thin book, big book, small book. Which book is between the thin book and the small book?",
    answer: "The big book", accept: ["big book", "the big one"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The reading corner is 8 steps from your desk. You have taken 3 steps toward it. How many more steps do you need?",
    answer: "5 steps", accept: ["5", "five steps", "five"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Aisha stands in front of the line. Ben stands behind Aisha. Who is at the front of the line?",
    choices: ["Ben", "Aisha", "They are side by side"],
    answer: "Aisha",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You face the front door of your house in Toronto. The mailbox is on your right. You turn all the way around. Is the mailbox now on your left or on your right?",
    answer: "On my left", accept: ["left", "on the left", "my left"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "On a bookcase, puzzles are on the bottom shelf, stories are on the middle shelf, and poems are on the top shelf. True or false: the stories are above the puzzles.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which directions are clear enough to follow?",
    choices: [
      "Go over there somehow",
      "Start at the door, take 4 steps forward, then 1 step to the right",
      "Walk a bit and turn",
    ],
    answer: "Start at the door, take 4 steps forward, then 1 step to the right",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Start at the door. Take 6 steps forward, then 4 steps back. How many steps from the door are you now? (b) Did the steps back move you toward the door or away from the door?",
    answer: "(a) 2 steps (b) toward the door",
    accept: ["2 steps; toward", "(a) 2 (b) toward", "2 steps and toward the door"],
    hints: ["", "", ""],
  },
];
