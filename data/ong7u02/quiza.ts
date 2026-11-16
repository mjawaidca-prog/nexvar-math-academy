// Quiz A - first attempt form. Ontario ON-F1.2/F1.4/F1.6.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is a reliable source for financial information?",
    choices: ["A government consumer agency website", "A post promising to double your money", "An ad for one product"],
    answer: "A government consumer agency website",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You save $700 at 3% interest for one year. How much interest do you earn?",
    answer: "$21",
    accept: ["21", "21 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Friends' choices pushing you to buy the same brand is...",
    choices: ["Peer influence", "A bank fee", "A tax"],
    answer: "Peer influence",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "An account charges an $8 monthly fee. How much is that over one year?",
    answer: "$96",
    accept: ["96", "96 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "For a $1,000 one-year loan, which rate costs the borrower less interest?",
    choices: ["12%", "5%", "They are equal"],
    answer: "5%",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You save $25 per week toward a $250 goal. How many weeks will it take?",
    answer: "10 weeks",
    accept: ["10", "ten weeks"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Advertising that makes a product seem necessary is what kind of influence?",
    choices: ["Societal", "A reliable source", "A fee"],
    answer: "Societal",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $900 at 10% interest for one year. How much interest do you pay?",
    answer: "$90",
    accept: ["90", "90 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "To choose the best savings account you should compare...",
    choices: ["Only the rate", "Rate and fees in dollars over the same period", "Only the bank's logo"],
    answer: "Rate and fees in dollars over the same period",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: an advertisement fairly compares all competing products.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
];
