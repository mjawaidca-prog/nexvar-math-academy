// Quiz A - first attempt form
// US G2 time to five minutes; a.m. and p.m. (CCSS 2.MD.C.7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A clock's minute hand points at 3 and its hour hand has just passed 5. Write the time.",
    answer: "5:15",
    accept: ["5:15"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A clock's minute hand points at 10 and its hour hand is between 8 and 9. Write the time.",
    answer: "8:50",
    accept: ["8:50"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "You wake up at 6:45 in the morning. Which is correct?",
    choices: ["6:45 a.m.", "6:45 p.m."],
    answer: "6:45 a.m.",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "A clock's minute hand points at 6 and its hour hand is halfway between 12 and 1. Write the time.",
    answer: "12:30",
    accept: ["12:30"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "The minute hand points at 11. How many minutes past the hour is it?",
    choices: ["11 minutes", "55 minutes", "50 minutes"],
    answer: "55 minutes",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Movie night starts at 7:30 in the evening. Write the time with a.m. or p.m.",
    answer: "7:30 p.m.",
    accept: ["7:30 p.m.", "7:30 pm"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A clock's minute hand points at 1 and its hour hand has just passed 9. Write the time.",
    answer: "9:05",
    accept: ["9:05"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Mia says a clock with the minute hand at 4 and the hour hand between 3 and 4 shows 3:04. Find Mia's mistake: what time does the clock really show?",
    answer: "3:20",
    accept: ["3:20"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "mc",
    question: "Which time is noon?",
    choices: ["12:00 a.m.", "12:00 p.m."],
    answer: "12:00 p.m.",
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A clock's minute hand points at 8 and its hour hand is between 4 and 5. Write the time. (b) Is a bedtime story at 8:00 in the a.m. or p.m.? Answer with the label only for (b).",
    answer: "(a) 4:40 (b) p.m.",
    accept: ["4:40; p.m.", "(a) 4:40. (b) p.m."],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
