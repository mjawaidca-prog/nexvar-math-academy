// Quiz B - parallel retake form
// US G1 time to the hour and half hour (CCSS 1.MD.B.3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A clock has its hour hand on 7 and its minute hand on 12. Write the time the digital way.",
    answer: "7:00",
    accept: ["7:00", "7 o'clock"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A clock has its minute hand on 6 and its hour hand halfway between 5 and 6. Write the time the digital way.",
    answer: "5:30",
    accept: ["5:30", "half past 5"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "Which digital time is the same as 3 o'clock?",
    choices: ["3:12", "12:03", "3:00"],
    answer: "3:00",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Write half past 8 the digital way.",
    answer: "8:30",
    accept: ["8:30"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "At 2 o'clock, where does the minute hand point?",
    choices: ["At 2", "At 12", "At 6"],
    answer: "At 12",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "A clock has its hour hand on 1 and its minute hand on 12. Write the time the digital way.",
    answer: "1:00",
    accept: ["1:00", "1 o'clock"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "mc",
    question: "A clock's hour hand is halfway between 11 and 12 and its minute hand points at 6. What time is it?",
    choices: ["11:30", "12:30", "6:30"],
    answer: "11:30",
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Ana says a clock with the minute hand on 6 and the hour hand halfway between 9 and 10 shows 6:30. Find Ana's mistake: what time does the clock really show? Write it the digital way.",
    answer: "9:30",
    accept: ["9:30", "half past 9"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "Write half past 4 the digital way.",
    answer: "4:30",
    accept: ["4:30"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A clock has its hour hand on 6 and its minute hand on 12. Write the time. (b) A clock has its minute hand on 6 and its hour hand halfway between 6 and 7. Write the time.",
    answer: "(a) 6:00 (b) 6:30",
    accept: ["6:00; 6:30", "(a) 6:00. (b) 6:30"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
