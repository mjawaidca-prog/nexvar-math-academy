// Quiz B - parallel form
// ON G9 C2.1/C2.2/C2.3 coding for algebra.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code:\n  set x = 5\n  set y = x * 3\n  print y\nWhat is printed?",
    choices: ["5", "8", "15"],
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code:\n  set a = 14\n  set b = a / 2 + 4\n  print b\nWhat value is printed?",
    answer: "11", accept: ["11.0"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code:\n  set score = 72\n  if score >= 50: print Pass\n  else: print Fail\nWhat word is printed?",
    answer: "Pass", accept: ["pass"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A sub-program is defined as: perimeter(side) returns 4 * side. What does the call perimeter(9) return?",
    answer: "36", accept: ["36.0"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which code correctly stores the value of the equation d = 4t - 2 when t is 6?",
    choices: [
      "set t = 6; set d = 4 * t - 2",
      "set t = 6; set d = 4 - 2 * t",
      "set d = 6; set t = 4 * d - 2",
    ],
    answer: "set t = 6; set d = 4 * t - 2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Code:\n  set total = 0\n  repeat 6 times:\n    total = total + 5\n  print total\nWhat value is printed?",
    answer: "30", accept: ["30.0"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Sub-programs: triple(n) returns 3 * n; minusTwo(n) returns n - 2. Main steps: set r = minusTwo(triple(7)); print r. What is printed?",
    choices: ["12", "19", "23"],
    answer: "19",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Code:\n  set x = 20\n  set x = x / 4\n  set x = x + 9\n  print x\nWhat value is printed?",
    answer: "14", accept: ["14.0"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Code:\n  set price = 80\n  set sale = price * 0.50\n  print sale\nThe code is altered by changing only the multiplier to 0.25. What value is printed after the change?",
    answer: "20", accept: ["20 dollars", "$20", "20.0"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Code:\n  set funds = 120\n  set cost = 95\n  if funds >= cost: print Can buy\n  else: print Cannot buy\nIs the printed message Can buy or Cannot buy?",
    choices: ["Can buy", "Cannot buy"],
    answer: "Can buy",
    hints: ["", "", ""],
  },
];
