// Quiz A - first attempt form
// ON G6 C3.1/C3.2 Coding: efficient code with conditional statements.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A program must add 7 to a total five times. Which code is the most efficient way to do exactly that?",
    choices: [
      "repeat 5 times: add 7 to total",
      "Write 'add 7 to total' on five separate lines",
      "repeat 7 times: add 5 to total",
      "repeat 35 times: add 1 to total",
    ],
    answer: "repeat 5 times: add 7 to total",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Code: set total to 4. repeat 5 times: add 4 to total. What is the final value of total?",
    answer: "24", accept: ["twenty-four", "twenty four"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Code: set total to 0. repeat 2 times: add 6 to total, then add 3 to total. What is the final value of total?",
    answer: "18", accept: ["eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Code: set mark to 80. if mark >= 75 then: display 'Honours'. else: display 'Keep going'. What does the code display? (>= means 'greater than or equal to'.)",
    choices: ["Keep going", "Honours", "Both messages", "Nothing"],
    answer: "Honours",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Code: set total to 0. repeat 3 times: add 9 to total. The repeat count is changed from 3 to 6. What is the new final value of total?",
    answer: "54", accept: ["fifty-four", "fifty four"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Original: set score to 0, then 'add 15 to score' on 4 separate lines. Altered: set score to 0. repeat 4 times: add 15 to score. What is the effect of the alteration?",
    choices: [
      "The outcome changes from 60 to 15, and the code is less efficient",
      "The outcome stays 60, and the code is more efficient",
      "The outcome changes from 15 to 60, and the code is more efficient",
      "Nothing changes at all",
    ],
    answer: "The outcome stays 60, and the code is more efficient",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Code: set price to 55. if price >= 50 then: display 'Free delivery'. else: display 'Delivery fee applies'. What does the code display?",
    answer: "Free delivery", accept: ["free delivery"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set total to 2. repeat 3 times: add 7 to total. if total > 20 then: subtract 3 from total. What is the final value of total?",
    answer: "20", accept: ["twenty"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What does 'efficient code' mean?",
    choices: [
      "Code that gets the same outcome with fewer steps or blocks",
      "Code with the longest lines",
      "Code that always gives the biggest number",
      "Code that never uses variables",
    ],
    answer: "Code that gets the same outcome with fewer steps or blocks",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Writing 'add 5 to total' on four separate lines and writing 'repeat 4 times: add 5 to total' give the same final total, but the repeat version is more efficient.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
