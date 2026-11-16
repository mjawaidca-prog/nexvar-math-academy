// Quiz B - second attempt form (parallel to Quiz A)
// ON G1 E1.5 directions and positions. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG1U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You are facing your friend. Your teacher says, 'Take 1 step back.' Which way do you move?",
    choices: ["Toward your friend", "Away from your friend", "Straight down"],
    answer: "Away from your friend",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Start at the tree. Take 3 steps forward, then take 6 more steps forward. How many steps do you take in all?",
    answer: "9 steps", accept: ["9", "nine steps", "nine"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A kite flies high above a park bench. A dog sits under the bench. Where is the dog compared to the kite?",
    choices: ["Above the kite", "Below the kite", "Beside the kite at the same height"],
    answer: "Below the kite",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Three cars are parked in a row in this order: blue car, red car, yellow car. Which car is between the blue car and the yellow car?",
    answer: "The red car", accept: ["red car", "red"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The gym is 10 steps from the classroom door. You have taken 6 steps toward the gym. How many more steps do you need?",
    answer: "4 steps", accept: ["4", "four steps", "four"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A plant sits on a windowsill. The windowsill is between the plant and the floor. What is closest to the floor?",
    choices: ["The plant", "The windowsill", "They are the same distance from the floor"],
    answer: "The windowsill",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You face the board. The door is on your right. You turn all the way around to face the back of the room. Is the door now on your left or on your right?",
    answer: "On my left", accept: ["left", "on the left", "my left"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "In a tower of blocks, the red block is on the bottom, the blue block is in the middle, and the green block is on top. True or false: the blue block is below the red block.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which directions are clear enough to follow?",
    choices: [
      "Start at the mat, take 2 steps forward, then 3 steps to the left",
      "Go that way for a while",
      "Turn sometime and walk",
    ],
    answer: "Start at the mat, take 2 steps forward, then 3 steps to the left",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Start at the gate. Take 8 steps forward, then 3 steps back. How many steps from the gate are you now? (b) Did the steps back move you toward the gate or away from the gate?",
    answer: "(a) 5 steps (b) toward the gate",
    accept: ["5 steps; toward", "(a) 5 (b) toward", "5 steps and toward the gate"],
    hints: ["", "", ""],
  },
];
