// Quiz A - first attempt form
// US G2 mental tens/hundreds and why strategies work (CCSS 2.NBT.B.8, 2.NBT.B.9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Mentally solve: 270 + 10 = ?",
    answer: "280",
    accept: ["280"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "Mentally solve: 480 - 100 = ?",
    answer: "380",
    accept: ["380"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "Mentally solve: 150 + 100 = ?",
    choices: ["160", "250", "240"],
    answer: "250",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Solve using place value: 37 + 20 = ?",
    answer: "57",
    accept: ["57"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "True or false: subtracting 10 from 623 changes only the tens digit.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Mentally solve: 745 - 10 = ?",
    answer: "735",
    accept: ["735"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "Solve using place value: 260 + 100 = ?",
    answer: "360",
    accept: ["360"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Sam says 380 + 10 = 480, because he made the first digit bigger. Find Sam's mistake: what is 380 + 10 really?",
    answer: "390",
    accept: ["390"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "mc",
    question: "In 84 - 30, which digit of 84 does NOT change?",
    choices: ["The tens digit", "The ones digit", "Both digits change"],
    answer: "The ones digit",
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) Mentally solve: 519 + 100 = ? (b) Mentally solve: 519 - 10 = ?",
    answer: "(a) 619 (b) 509",
    accept: ["619; 509", "(a) 619. (b) 509"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
