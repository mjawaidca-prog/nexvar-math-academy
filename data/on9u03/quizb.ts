// Quiz B - parallel retake form. Ontario ON-F1.1/F1.2.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "An emergency fund is for...",
    choices: ["Planned holiday shopping", "Unexpected costs like repairs", "Paying annual fees for fun"],
    answer: "Unexpected costs like repairs",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An $8,000 one-year loan at 6% interest costs how much in interest?",
    answer: "$480",
    accept: ["480", "480 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A phone falls in value from $900 to $720. This is...",
    choices: ["Appreciation", "Depreciation", "A discount"],
    answer: "Depreciation",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A rent payment rose from $1,000 to $1,100 per month. What is the percent increase?",
    answer: "10%",
    accept: ["10", "10 percent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "When interest rates rise from 2% to 6%, borrowing the same amount becomes...",
    choices: ["Cheaper", "About three times as expensive in interest", "Free"],
    answer: "About three times as expensive in interest",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A graph shows a card's value: Year 0: $30, Year 1: $45, Year 2: $60. By how much did the value change from Year 1 to Year 2?",
    answer: "$15",
    accept: ["15", "15 dollars", "+$15"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Using a past situation to decide today requires understanding its...",
    choices: ["Context and the related calculations", "Logo colours only", "Nothing at all"],
    answer: "Context and the related calculations",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A house appreciates from $400,000 to $440,000. What is the percent appreciation?",
    answer: "10%",
    accept: ["10", "10 percent"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A value graph that stays flat for 3 years shows...",
    choices: ["Rapid appreciation", "No change in value", "Rapid depreciation"],
    answer: "No change in value",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: new cars typically depreciate in their first years.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
