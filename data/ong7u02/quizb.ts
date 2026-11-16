// Quiz B - parallel retake form. Ontario ON-F1.2/F1.4/F1.6.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is NOT a reliable main source for comparing accounts?",
    choices: ["Bank account pages", "A government consumer website", "A paid influencer post praising one app"],
    answer: "A paid influencer post praising one app",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "You save $900 at 2% interest for one year. How much interest do you earn?",
    answer: "$18",
    accept: ["18", "18 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A family's habit of saving from every paycheque is an influence from...",
    choices: ["Family and cultural values", "ATM fees", "Weather"],
    answer: "Family and cultural values",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "An account charges a $6 monthly fee. How much is that over one year?",
    answer: "$72",
    accept: ["72", "72 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "For a $2,000 one-year loan, which rate costs the borrower less interest?",
    choices: ["9%", "4%", "They are equal"],
    answer: "4%",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You save $20 per week toward a $160 goal. How many weeks will it take?",
    answer: "8 weeks",
    accept: ["8", "eight weeks"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "When income falls, a likely effect on decisions is...",
    choices: ["Postponing large purchases and focusing on needs", "Earning more interest automatically", "No effect at all"],
    answer: "Postponing large purchases and focusing on needs",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $1,200 at 5% interest for one year. How much interest do you pay?",
    answer: "$60",
    accept: ["60", "60 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Two accounts pay the same rate; one charges monthly fees and the other does not. The better choice is...",
    choices: ["The one with fees", "The one without fees", "They are always equal"],
    answer: "The one without fees",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: the lowest-rate loan with no extra fees has the lowest total cost for a borrower.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
