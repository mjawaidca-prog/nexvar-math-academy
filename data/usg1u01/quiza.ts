// Quiz A - first attempt form
// US G1 time to the hour and half hour (CCSS 1.MD.B.3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A clock has its hour hand on 4 and its minute hand on 12. Write the time the digital way.",
    answer: "4:00",
    accept: ["4:00", "4 o'clock"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A clock has its minute hand on 6 and its hour hand halfway between 1 and 2. Write the time the digital way.",
    answer: "1:30",
    accept: ["1:30", "half past 1"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "Which digital time is the same as 6 o'clock?",
    choices: ["6:12", "6:00", "12:06"],
    answer: "6:00",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Write half past 3 the digital way.",
    answer: "3:30",
    accept: ["3:30"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "At 9:30, where does the minute hand point?",
    choices: ["At 12", "At 9", "At 6"],
    answer: "At 6",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "A clock has its hour hand on 10 and its minute hand on 12. Write the time the digital way.",
    answer: "10:00",
    accept: ["10:00", "10 o'clock"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "mc",
    question: "A clock's hour hand is halfway between 8 and 9 and its minute hand points at 6. What time is it?",
    choices: ["9:30", "8:30", "6:30"],
    answer: "8:30",
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Sam says a clock with the hour hand on 5 and the minute hand on 12 shows 12:05. Find Sam's mistake: what time does the clock really show? Write it the digital way.",
    answer: "5:00",
    accept: ["5:00", "5 o'clock"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "Write half past 10 the digital way.",
    answer: "10:30",
    accept: ["10:30"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A clock has its hour hand on 2 and its minute hand on 12. Write the time. (b) A clock has its minute hand on 6 and its hour hand halfway between 2 and 3. Write the time.",
    answer: "(a) 2:00 (b) 2:30",
    accept: ["2:00; 2:30", "(a) 2:00. (b) 2:30"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
