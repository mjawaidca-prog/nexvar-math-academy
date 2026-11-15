// Quiz B - parallel retake form
// BC G1 "likelihood of familiar life events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A new day will start tomorrow. Which word fits best?",
    choices: ["Certain", "Impossible", "Less likely"], answer: "Certain",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An elephant will fly over your house tonight. Will this always, sometimes, or never happen?",
    answer: "Never", accept: ["never happen", "never happens", "impossible"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which event is impossible?",
    choices: ["A frog jumps into a pond", "A horse reads a book out loud", "A frog sits on a leaf"], answer: "A horse reads a book out loud",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bag holds 2 red marbles and 5 blue marbles. You pick one marble without looking. Which colour is more likely?",
    answer: "Blue", accept: ["blue"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "You might see a friend at the park today. Which word fits best?",
    choices: ["Never", "Always", "Sometimes"], answer: "Sometimes",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box holds 1 pencil and 4 pens. You pick one item without looking. Which item are you less likely to pick?",
    answer: "A pencil", accept: ["pencil", "a pencil"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which event is certain?",
    choices: ["Ice melts in the warm sun", "You will find money on the ground today", "Every seed you plant will grow"], answer: "Ice melts in the warm sun",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"Picking yellow is more likely, because I like yellow best.\" The bag holds 3 yellow marbles and 6 purple marbles. Find Leo's mistake: which colour is really more likely?",
    answer: "Purple", accept: ["purple", "Purple - there are more purple marbles (6) than yellow marbles (3). Liking a colour does not change the chance."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A spinner is almost all green, with one small orange part. You spin once. Which colour is less likely?",
    answer: "Orange", accept: ["orange"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A fish lives its whole life with no water at all. Is that certain or impossible? (b) A bag holds 8 white beads and 2 grey beads. You pick one bead without looking. Which colour is more likely?",
    answer: "(a) Impossible (b) White", accept: ["impossible; white", "Impossible and White"],
    hints: ["", "", ""],
  },
];
