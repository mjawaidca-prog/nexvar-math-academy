// Quiz B - parallel retake form
// US G2 mental tens/hundreds and why strategies work (CCSS 2.NBT.B.8, 2.NBT.B.9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Mentally solve: 360 + 10 = ?",
    answer: "370",
    accept: ["370"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "Mentally solve: 590 - 100 = ?",
    answer: "490",
    accept: ["490"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "Mentally solve: 420 - 10 = ?",
    choices: ["320", "410", "400"],
    answer: "410",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Solve using place value: 65 + 30 = ?",
    answer: "95",
    accept: ["95"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "True or false: adding 10 to 438 changes only the hundreds digit.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Mentally solve: 812 + 100 = ?",
    answer: "912",
    accept: ["912"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "Solve using place value: 175 - 100 = ?",
    answer: "75",
    accept: ["75"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Ana says 250 - 100 = 240, because she made the middle digit smaller. Find Ana's mistake: what is 250 - 100 really?",
    answer: "150",
    accept: ["150"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "mc",
    question: "In 47 + 20, which digit of 47 does NOT change?",
    choices: ["The ones digit", "The tens digit", "Both digits change"],
    answer: "The ones digit",
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) Mentally solve: 284 - 100 = ? (b) Mentally solve: 284 + 10 = ?",
    answer: "(a) 184 (b) 294",
    accept: ["184; 294", "(a) 184. (b) 294"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
