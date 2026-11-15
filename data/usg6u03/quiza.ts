// Quiz A - first attempt form
// US G6 6.EE.B.8 (Q1-Q5, Q8, Q10) and folded 6.NS.C.7d (Q6, Q7, Q9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "More than 9 people are on the bus. Let n be the number of people. Write the inequality.",
    answer: "n > 9", accept: ["n>9"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A jar holds at most 20 marbles. Let m be the number of marbles. Write the inequality.",
    answer: "m <= 20", accept: ["m<=20", "m ≤ 20"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A number line has an open dot at 6 with an arrow to the right. Write the inequality it graphs. Use x as the variable.",
    answer: "x > 6", accept: ["x>6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Is 4 a solution of x >= 4? Answer Yes or No.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which value is a solution of x < 7?",
    choices: ["7", "8", "6", "9"], answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is |-13|?",
    answer: "13", accept: ["13 units"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which number is greater: -4 or -11? Write the greater number.",
    answer: "-4", accept: ["negative 4"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon writes 'a student must read at least 12 pages' as x > 12. Find Jon's mistake: write the correct inequality.",
    answer: "x >= 12", accept: ["x>=12", "x ≥ 12"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Which balance represents the greater debt: -$18 or -$30? Write the balance.",
    answer: "-$30", accept: ["-30", "-30 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Is 5 a solution of x < 5? Answer Yes or No. (b) Is 5 a solution of x <= 5? Answer Yes or No.",
    answer: "(a) No (b) Yes", accept: ["No; Yes", "(a) No. (b) Yes"],
    hints: ["", "", ""],
  },
];
