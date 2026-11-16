// Quiz B - parallel retake form. Ontario ON-F1.1.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Handing a $10 bill to a cashier is paying with...",
    choices: ["A cheque", "Cash", "An e-transfer"],
    answer: "Cash",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A juice box costs $2. You pay with a $5 bill. How much change do you get?",
    answer: "$3",
    accept: ["3", "3 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "When you tap a debit card, the money comes from...",
    choices: ["Your own bank account right away", "A loan you repay next year", "The store's account"],
    answer: "Your own bank account right away",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Money sent online from your bank account to a friend's bank account is called an ___.",
    answer: "E-transfer",
    accept: ["e-transfer", "Interac e-Transfer"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A written order to your bank to pay someone is...",
    choices: ["A gift card", "Cash", "A cheque"],
    answer: "A cheque",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You buy a $7 plant and a $8 pot. You pay with a $20 bill. How much change do you get?",
    answer: "$5",
    accept: ["5", "5 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A $20 prepaid card for one bookstore is a ___ card.",
    answer: "Gift",
    accept: ["gift", "gift card"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A hat costs $14. You pay with a $20 bill. How much change should you get?",
    answer: "$6",
    accept: ["6", "6 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which of these IS a method of payment?",
    choices: ["A price tag", "A debit card", "A receipt"],
    answer: "A debit card",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: cash is one way to pay for goods and services.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
