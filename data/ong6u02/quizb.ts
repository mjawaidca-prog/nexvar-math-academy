// Quiz B - parallel retake form. Ontario ON-F1.1/F1.4/F1.5.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is an advantage of cash?",
    choices: ["No fees and no debt when you pay in person", "It works for all online shopping", "The bank replaces lost bills"],
    answer: "No fees and no debt when you pay in person",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An account charges a $3 monthly fee. How much does the fee cost in one year?",
    answer: "$36",
    accept: ["36", "36 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A disadvantage of cheques is that...",
    choices: ["They clear instantly", "They can take days to clear", "They are only used online"],
    answer: "They can take days to clear",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Taking a book from the library and returning it in two weeks is...",
    choices: ["Donating", "Borrowing", "Trading"],
    answer: "Borrowing",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You save $1,000 at 2% interest for one year. How much interest do you earn?",
    answer: "$20",
    accept: ["20", "20 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "An interest rate is...",
    choices: ["A percentage charged or paid over time", "A flat $5 service charge", "The price of a debit card"],
    answer: "A percentage charged or paid over time",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A neighbour lends you a ladder and you return it on Friday. The neighbour is...",
    choices: ["Donating", "Trading", "Lending"],
    answer: "Lending",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $500 at 6% interest for one year. How much interest do you pay?",
    answer: "$30",
    accept: ["30", "30 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Debit is a good choice when you want to...",
    choices: ["Borrow money for a year", "Pay with your own money right away and avoid debt", "Pay nothing at all"],
    answer: "Pay with your own money right away and avoid debt",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: every payment method has both advantages and disadvantages.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
