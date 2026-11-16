// Quiz A - first attempt form
// ON G9 C2.1/C2.2/C2.3 coding for algebra.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code:\n  set x = 3\n  set y = x * 4\n  print y\nWhat is printed?",
    choices: ["3", "7", "12"],
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code:\n  set a = 10\n  set b = a / 2 + 1\n  print b\nWhat value is printed?",
    answer: "6", accept: ["6.0"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code:\n  set score = 45\n  if score >= 50: print Pass\n  else: print Fail\nWhat word is printed?",
    answer: "Fail", accept: ["fail"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A sub-program is defined as: perimeter(side) returns 4 * side. What does the call perimeter(11) return?",
    answer: "44", accept: ["44.0"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which code correctly stores the value of the equation d = 5t - 3 when t is 4?",
    choices: [
      "set t = 4; set d = 5 * t - 3",
      "set t = 4; set d = 5 - 3 * t",
      "set d = 4; set t = 5 * d - 3",
    ],
    answer: "set t = 4; set d = 5 * t - 3",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Code:\n  set total = 0\n  repeat 4 times:\n    total = total + 6\n  print total\nWhat value is printed?",
    answer: "24", accept: ["24.0"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Sub-programs: triple(n) returns 3 * n; minusTwo(n) returns n - 2. Main steps: set r = minusTwo(triple(5)); print r. What is printed?",
    choices: ["10", "13", "17"],
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Code:\n  set x = 8\n  set x = x / 2\n  set x = x + 9\n  print x\nWhat value is printed?",
    answer: "13", accept: ["13.0"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Code:\n  set price = 60\n  set sale = price * 0.50\n  print sale\nThe code is altered by changing only the multiplier to 0.25. What value is printed after the change?",
    answer: "15", accept: ["15 dollars", "$15", "15.0"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Code:\n  set funds = 90\n  set cost = 95\n  if funds >= cost: print Can buy\n  else: print Cannot buy\nIs the printed message Can buy or Cannot buy?",
    choices: ["Can buy", "Cannot buy"],
    answer: "Cannot buy",
    hints: ["", "", ""],
  },
];
