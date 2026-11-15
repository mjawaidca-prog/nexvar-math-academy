// Quiz B - parallel retake form
// BC G2 "likelihood of familiar life events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The sun will set tonight. Is this event certain, uncertain, or impossible?",
    choices: ["Impossible", "Uncertain", "Certain"], answer: "Certain",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You will get a letter in the mail tomorrow. Is this event certain or uncertain?",
    answer: "Uncertain", accept: ["uncertain"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A spinner has 2 equal parts: STAR and HEART. Spinning STAR and spinning HEART are: more likely, less likely, or equally likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A bag holds 1 red marble and 5 blue marbles. You pick one without looking. Which colour is more likely?",
    choices: ["Red", "Blue", "Both the same"], answer: "Blue",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bag holds 7 white marbles and 3 black marbles. You pick one without looking. Which colour is less likely?",
    answer: "Black", accept: ["black"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You toss a fair coin. Tossing heads is ___ tossing tails.",
    choices: ["More likely than", "Less likely than", "Just as likely as"], answer: "Just as likely as",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which event is impossible?",
    choices: ["A bird sings", "A bird bakes a cake", "A bird sits in a tree"], answer: "A bird bakes a cake",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tomas says: \"Picking green is more likely, because green is my team's colour.\" The bag holds 6 orange marbles and 2 green marbles. Find Tomas's mistake: which colour is really more likely?",
    answer: "Orange", accept: ["orange", "Orange - a team colour does not change the chance. There are 6 orange marbles and only 2 green marbles, so orange is more likely."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A bag holds only red marbles. Picking a blue marble is: certain, uncertain, or impossible?",
    answer: "Impossible", accept: ["impossible"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A plant will need water to keep growing. Is that certain or uncertain? (b) A spinner has 4 equal parts: 1 star and 3 hearts. Which symbol is more likely?",
    answer: "(a) Certain (b) Hearts", accept: ["certain; hearts", "Certain and Hearts", "(a) Certain. (b) Hearts - they cover 3 of the 4 equal parts."],
    hints: ["", "", ""],
  },
];
