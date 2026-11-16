// Quiz A - first attempt form. Ontario ON-F1.1.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which payment method is physical money - coins and bills?",
    choices: ["E-transfer", "Cash", "Credit card"],
    answer: "Cash",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A muffin costs $3. You pay with a $5 bill. How much change do you get?",
    answer: "$2",
    accept: ["2", "2 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A debit card pays with money from...",
    choices: ["The card company's money, repaid later", "Your own bank account, right away", "A gift card balance"],
    answer: "Your own bank account, right away",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Name the payment method: a written paper order telling a bank to pay the person named on it.",
    answer: "Cheque",
    accept: ["a cheque", "check"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which method sends money electronically from one bank account to another?",
    choices: ["Cash", "Cheque", "E-transfer"],
    answer: "E-transfer",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You buy a $6 card and a $5 balloon. You pay with a $20 bill. How much change do you get?",
    answer: "$9",
    accept: ["9", "9 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A card prepaid with $30 that can only be spent at one shoe store is called a ___ card.",
    answer: "Gift",
    accept: ["gift", "gift card"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "Pencils cost $6. You pay with a $10 bill. How much change should you get?",
    answer: "$4",
    accept: ["4", "4 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which is NOT a method of payment?",
    choices: ["Debit card", "E-transfer", "A shopping list"],
    answer: "A shopping list",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a credit card takes money right away from your own bank account.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
];
