// Quiz B - parallel retake form
// US G6 6.EE.B.8 (Q1-Q5, Q8, Q10) and folded 6.NS.C.7d (Q6, Q7, Q9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Fewer than 15 seats are left. Let t be the number of seats left. Write the inequality.",
    answer: "t < 15", accept: ["t<15"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A hiker must walk at least 30 minutes. Let a be the number of minutes. Write the inequality.",
    answer: "a >= 30", accept: ["a>=30", "a ≥ 30"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A number line has a filled dot at 3 with an arrow to the left. Write the inequality it graphs. Use x as the variable.",
    answer: "x <= 3", accept: ["x<=3", "x ≤ 3"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is 10 a solution of x > 10? Answer Yes or No.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which value is a solution of x >= 8?",
    choices: ["5", "6", "7", "9"], answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is |-9|?",
    answer: "9", accept: ["9 units"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which temperature is colder: -3 degrees Fahrenheit or -14 degrees Fahrenheit? Write the colder temperature as a number.",
    answer: "-14", accept: ["-14 degrees", "-14 degrees Fahrenheit"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue graphs x >= 2 with an open dot at 2. Find Sue's mistake: what kind of dot should she have used? Answer with two words, like 'open dot' or 'filled dot'.",
    answer: "Filled dot", accept: ["filled dot", "Filled"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Which number is greater: -20 or -8? Write the greater number.",
    answer: "-8", accept: ["negative 8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) What is |-6|? (b) Is -6 greater than -2? Answer Yes or No.",
    answer: "(a) 6 (b) No", accept: ["6; No", "(a) 6. (b) No"],
    hints: ["", "", ""],
  },
];
