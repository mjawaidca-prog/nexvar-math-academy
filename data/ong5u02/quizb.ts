// Quiz B - parallel retake form. Ontario ON-F1.1/F1.6/F1.4.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A bus company is paid by a school using money sent electronically account-to-account. This is...",
    choices: ["An e-transfer", "Cash", "Bartering"],
    answer: "An e-transfer",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In Ontario, HST is 13%. How much HST is charged on a $50 purchase, to the nearest cent?",
    answer: "$6.50",
    accept: ["6.50", "6.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Income tax is collected mainly by...",
    choices: ["City governments only", "Federal and provincial governments", "Banks"],
    answer: "Federal and provincial governments",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Money owed to a lender that must be repaid is a...",
    choices: ["Debt", "Gift", "Discount"],
    answer: "Debt",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You borrow $90 and repay $90 plus $9 interest. How much do you repay in total?",
    answer: "$99",
    accept: ["99", "99 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is a public service paid for with tax revenue?",
    choices: ["Hospitals", "Private birthday parties", "Movie tickets"],
    answer: "Hospitals",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A $40 item in Ontario has 13% HST added. What is the total price, to the nearest cent?",
    answer: "$45.20",
    accept: ["45.20", "45.2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $300. Interest of $30 is added. How much must you repay in total?",
    answer: "$330",
    accept: ["330", "330 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Interest charged on a loan is...",
    choices: ["The cost of borrowing", "A gift from the bank", "A type of tax receipt"],
    answer: "The cost of borrowing",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: repaying a credit card balance quickly and in full can help you avoid interest.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
