// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U10-income.md (outcome AB-MAT10-3-N2, A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Every deduction rate used is given inside the item, as in the source.

import type { PracticeItem } from "../u04";

export const T3U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is an example of PIECEWORK pay?",
    choices: ["$18 per hour", "$0.90 for each basket of apples picked", "$48,000 per year", "7% of total sales"], answer: "$0.90 for each basket of apples picked",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A shift lasts 6 hours 15 minutes. Express the shift length in decimal hours.",
    answer: "6.25 h", accept: ["6.25 hours", "6.25"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A worker earns $16/h. In one week she works 36 regular hours plus 2 overtime hours at time and a half. What is her gross pay?",
    answer: "$624", accept: ["$624.00", "Regular 36 x 16 = 576; overtime rate 1.5 x 16 = 24; 2 x 24 = 48; 576 + 48 = $624"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A salary is $71,500 per year, paid weekly. What is each weekly payment?",
    answer: "$1,375", accept: ["$1,375.00", "71,500 / 52 = $1,375"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A salesperson earns a base wage of $350 per week plus commission at 8% of sales. This week's sales are $4,375. What is the gross pay?",
    answer: "$700", accept: ["$700.00", "Commission 0.08 x 4,375 = 350; 350 + 350 = $700"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A piecework worker is paid $1.85 per part assembled and assembles 120 parts. What is the gross pay?",
    answer: "$222", accept: ["$222.00", "120 x 1.85 = $222"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Gross pay is $940. Deductions: CPP at a given rate of 5%, EI at a given rate of 2%, income tax at a given rate of 10%, and a health plan charge of $11. Find the net pay.",
    answer: "Net pay $769.20", accept: ["CPP 0.05 x 940 = 47; EI 0.02 x 940 = 18.80; tax 0.10 x 940 = 94; health plan 11; total deductions 47 + 18.80 + 94 + 11 = 170.80; net 940 - 170.80 = $769.20.", "$769.20"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A time record shows a shift of 7 h 30 min entered as 7.3 hours. At a wage of $20/h, the pay is calculated as 7.3 x 20 = $146. Find the error and give the correct pay for the shift.",
    answer: "$150 - the shift is 7.5 h, not 7.3 h", accept: ["30 minutes is 0.5 of an hour, not 0.3 - the shift is 7.5 h. Correct pay: 7.5 x 20 = $150.", "$150"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A spreadsheet models gross pay as: gross = rate x hours. A worker's hours increase from 30 to 34 per week at a rate of $18/h. How much does the weekly gross pay increase?",
    answer: "$72", accept: ["$72.00", "Increase of 4 hours x $18 = $72"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) After total deductions of $285 were subtracted, a worker's net pay was $1,015. Using net pay = gross pay - deductions, what was the gross pay?",
    answer: "$1,300", accept: ["Gross = net + deductions = 1,015 + 285 = $1,300.", "1300"],
    hints: ["", "", ""],
  },
];
