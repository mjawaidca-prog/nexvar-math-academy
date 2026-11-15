// Quiz A - first attempt form
// BC G2 "likelihood of familiar life events"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Winter will come after fall this year. Is this event certain, uncertain, or impossible?",
    choices: ["Uncertain", "Certain", "Impossible"], answer: "Certain",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Your team will win its game on Friday. Is this event certain or uncertain?",
    answer: "Uncertain", accept: ["uncertain"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "You toss a fair coin. Getting heads and getting tails are: more likely, less likely, or equally likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A bag holds 6 red marbles and 2 blue marbles. You pick one without looking. Which colour is more likely?",
    choices: ["Blue", "Red", "Both the same"], answer: "Red",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bag holds 2 red marbles and 6 blue marbles. You pick one without looking. Which colour is less likely?",
    answer: "Red", accept: ["red"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A spinner is split into two equal halves: SUN and MOON. Spinning SUN and spinning MOON are...",
    choices: ["Equally likely", "SUN is more likely", "MOON is more likely"], answer: "Equally likely",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which event is impossible?",
    choices: ["A frog jumps", "A frog sits on a leaf", "A frog drives a bus"], answer: "A frog drives a bus",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rin says: \"Picking yellow is more likely, because yellow is a happy colour.\" The bag holds 2 yellow marbles and 7 red marbles. Find Rin's mistake: which colour is really more likely?",
    answer: "Red", accept: ["red", "Red - feelings about a colour do not change the chance. There are 7 red marbles and only 2 yellow marbles, so red is more likely."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "You roll a regular die with faces 1 to 6. Rolling a 7 is: certain, uncertain, or impossible?",
    answer: "Impossible", accept: ["impossible"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Snow will fall somewhere in Canada this winter. Is that certain or uncertain? (b) A bag holds 3 pens and 3 pencils. You pick one without looking. Picking a pen and picking a pencil are...?",
    answer: "(a) Certain (b) Equally likely", accept: ["certain; equally likely", "Certain and Equally likely"],
    hints: ["", "", ""],
  },
];
