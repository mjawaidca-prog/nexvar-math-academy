// Quiz A - first attempt form
// BC G1 "likelihood of familiar life events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Tonight, the sun will go down. Which word fits best?",
    choices: ["Impossible", "Uncertain", "Certain"], answer: "Certain",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A cat will bark like a dog. Will this always, sometimes, or never happen?",
    answer: "Never", accept: ["never happen", "never happens", "impossible"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which event is impossible?",
    choices: ["A bird flies over a lake", "A fish rides a bicycle", "Rain makes the ground wet"], answer: "A fish rides a bicycle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bag holds 3 red marbles and 1 blue marble. You pick one marble without looking. Which colour is more likely?",
    answer: "Red", accept: ["red"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "It might rain tomorrow. Which word fits best?",
    choices: ["Always", "Sometimes", "Never"], answer: "Sometimes",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box holds 6 apples and 2 oranges. You pick one fruit without looking. Which fruit are you less likely to pick?",
    answer: "An orange", accept: ["orange", "oranges", "an orange"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which event is certain?",
    choices: ["You will win every game you play", "The sun will rise tomorrow", "It will snow on your birthday"], answer: "The sun will rise tomorrow",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"Picking green is more likely, because green is listed first.\" The bag holds 5 red marbles and 2 green marbles. Find Mia's mistake: which colour is really more likely?",
    answer: "Red", accept: ["red", "Red - there are more red marbles (5) than green marbles (2). Being listed first does not change the chance."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A spinner is all red except for one small blue part. You spin once. Which colour is less likely?",
    answer: "Blue", accept: ["blue"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A snowman sits in a hot oven and does not melt at all. Is that certain or impossible? (b) A drawer holds 7 black socks and 1 white sock. You pick one sock without looking. Which colour is more likely?",
    answer: "(a) Impossible (b) Black", accept: ["impossible; black", "Impossible and Black"],
    hints: ["", "", ""],
  },
];
