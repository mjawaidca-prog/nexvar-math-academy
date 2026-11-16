// Quiz A - first attempt form. Ontario ON-F1.1/F1.2.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Inflation means...",
    choices: ["Prices generally rise over time, so money buys less", "Prices all fall to zero", "One store charges a fee"],
    answer: "Prices generally rise over time, so money buys less",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A $10,000 one-year loan at 5% interest costs how much in interest?",
    answer: "$500",
    accept: ["500", "500 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A collectible rises in value from $200 to $260. This is...",
    choices: ["Depreciation", "Appreciation", "Inflation"],
    answer: "Appreciation",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A jacket's price rose from $40 to $50. What is the percent increase?",
    answer: "25%",
    accept: ["25", "25 percent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Savings set aside for unexpected costs are called...",
    choices: ["A loan", "An emergency fund", "A tax"],
    answer: "An emergency fund",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A graph shows a bike's value: Year 0: $500, Year 1: $420, Year 2: $360. By how much did the value change from Year 0 to Year 1?",
    answer: "-$80",
    accept: ["-80", "$80 decrease", "80 less"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The circumstances around a past financial situation - rates, prices, timing, causes - are its...",
    choices: ["Context", "Principal", "Discount"],
    answer: "Context",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A car depreciates from $30,000 by 10% in a year. What is it worth after the year?",
    answer: "$27,000",
    accept: ["27000", "27000 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A downward-sloping graph of an item's value over time shows...",
    choices: ["Appreciation", "Depreciation", "No change"],
    answer: "Depreciation",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: percent change is calculated as change divided by the ORIGINAL value.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
