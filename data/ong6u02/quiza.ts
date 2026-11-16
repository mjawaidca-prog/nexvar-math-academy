// Quiz A - first attempt form. Ontario ON-F1.1/F1.4/F1.5.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is a disadvantage of cash?",
    choices: ["It charges monthly interest", "If it is lost or stolen, it is usually gone", "It needs internet access"],
    answer: "If it is lost or stolen, it is usually gone",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An account charges a $6 monthly fee. How much does the fee cost in one year?",
    answer: "$72",
    accept: ["72", "72 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which is an advantage of an e-transfer?",
    choices: ["It sends money to someone far away quickly", "It needs no bank account", "It works with no technology"],
    answer: "It sends money to someone far away quickly",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Giving a coat to a shelter and expecting nothing back is...",
    choices: ["Trading", "Lending", "Donating"],
    answer: "Donating",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You save $400 at 5% interest for one year. How much interest do you earn?",
    answer: "$20",
    accept: ["20", "20 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is a FEE?",
    choices: ["3% per year on savings", "A $10 monthly account fee", "7% per year on a loan"],
    answer: "A $10 monthly account fee",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Swapping your extra cards for a friend's extra stickers is...",
    choices: ["Borrowing", "Trading", "Donating"],
    answer: "Trading",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $250 at 8% interest for one year. How much interest do you pay?",
    answer: "$20",
    accept: ["20", "20 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A disadvantage of credit cards is...",
    choices: ["Stores never accept them", "Interest on unpaid balances makes purchases cost more", "They pay with your own money"],
    answer: "Interest on unpaid balances makes purchases cost more",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a higher interest rate on SAVINGS is better for the saver.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
