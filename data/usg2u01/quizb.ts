// Quiz B - parallel retake form
// US G2 time to five minutes; a.m. and p.m. (CCSS 2.MD.C.7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A clock's minute hand points at 4 and its hour hand has just passed 6. Write the time.",
    answer: "6:20",
    accept: ["6:20"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A clock's minute hand points at 9 and its hour hand is between 3 and 4. Write the time.",
    answer: "3:45",
    accept: ["3:45"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "You eat supper at 5:45 in the evening. Which is correct?",
    choices: ["5:45 a.m.", "5:45 p.m."],
    answer: "5:45 p.m.",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "A clock's minute hand points at 6 and its hour hand is halfway between 7 and 8. Write the time.",
    answer: "7:30",
    accept: ["7:30"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "The minute hand points at 2. How many minutes past the hour is it?",
    choices: ["2 minutes", "20 minutes", "10 minutes"],
    answer: "10 minutes",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "The school bus comes at 7:50 in the morning. Write the time with a.m. or p.m.",
    answer: "7:50 a.m.",
    accept: ["7:50 a.m.", "7:50 am"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A clock's minute hand points at 12 and its hour hand is right on 11. Write the time.",
    answer: "11:00",
    accept: ["11:00"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Leo says a clock with the minute hand at 7 and the hour hand between 2 and 3 shows 2:07. Find Leo's mistake: what time does the clock really show?",
    answer: "2:35",
    accept: ["2:35"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "mc",
    question: "Which time is midnight?",
    choices: ["12:00 a.m.", "12:00 p.m."],
    answer: "12:00 a.m.",
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A clock's minute hand points at 5 and its hour hand is between 10 and 11. Write the time. (b) Is breakfast at 7:00 in the a.m. or p.m.? Answer with the label only for (b).",
    answer: "(a) 10:25 (b) a.m.",
    accept: ["10:25; a.m.", "(a) 10:25. (b) a.m."],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
