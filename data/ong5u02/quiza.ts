// Quiz A - first attempt form. Ontario ON-F1.1/F1.6/F1.4.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Wages paid electronically straight into a bank account are called...",
    choices: ["A money order", "Direct deposit", "A cheque"],
    answer: "Direct deposit",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In Ontario, HST is 13%. How much HST is charged on a $100 purchase?",
    answer: "$13.00",
    accept: ["$13", "13", "13 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Property tax on homes is collected by which government?",
    choices: ["Municipal government", "Federal government", "No government - stores collect it"],
    answer: "Municipal government",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Buying something now and paying for it later is called buying on...",
    choices: ["Cash", "Credit", "Sale"],
    answer: "Credit",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You borrow $40 and repay $40 plus $4 interest. How much do you repay in total?",
    answer: "$44",
    accept: ["44", "44 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Tax revenue is used by governments to...",
    choices: ["Provide public services like schools and roads", "Give every store free stock", "Pay for advertisements"],
    answer: "Provide public services like schools and roads",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A $60 item in Ontario has 13% HST added. What is the total price, to the nearest cent?",
    answer: "$67.80",
    accept: ["67.80", "67.8"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $150. Interest of $15 is added. How much must you repay in total?",
    answer: "$165",
    accept: ["165", "165 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Money that you owe and must repay is called...",
    choices: ["Income", "A debt", "A refund"],
    answer: "A debt",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: an e-transfer moves money between bank accounts with no cash changing hands.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
