// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U10-income.md (outcome AB-MAT10-3-N2, A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Every deduction rate used is given inside the item, as in the source.

import type { PracticeItem } from "../u04";

export const T3U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is an example of CONTRACT pay?",
    choices: ["$19 per hour", "A fixed $3,600 to paint a house, paid when the job is finished", "$39,000 per year", "9% of total sales"], answer: "A fixed $3,600 to paint a house, paid when the job is finished",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A shift lasts 8 hours 45 minutes. Express the shift length in decimal hours.",
    answer: "8.75 h", accept: ["8.75 hours", "8.75"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A worker earns $15.50/h. In one week he works 40 regular hours plus 5 overtime hours at time and a half. What is his gross pay?",
    answer: "$736.25", accept: ["Regular 40 x 15.50 = 620; overtime rate 1.5 x 15.50 = 23.25; 5 x 23.25 = 116.25; 620 + 116.25 = $736.25"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A salary is $39,000 per year, paid monthly. What is each monthly payment?",
    answer: "$3,250", accept: ["$3,250.00", "39,000 / 12 = $3,250"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A salesperson earns commission only, at a single rate of 9% of sales. This month she sells $6,300 of equipment. What is her gross pay?",
    answer: "$567", accept: ["$567.00", "0.09 x 6,300 = $567"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A server works 25 hours at $16.25 per hour and receives $86 in tips. What is the gross pay?",
    answer: "$492.25", accept: ["25 x 16.25 = 406.25; 406.25 + 86 = $492.25"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Gross pay is $1,080. Deductions: CPP at a given rate of 5%, EI at a given rate of 1.5%, income tax at a given rate of 11%, and union dues of $13. Find the net pay.",
    answer: "Net pay $878", accept: ["CPP 0.05 x 1,080 = 54; EI 0.015 x 1,080 = 16.20; tax 0.11 x 1,080 = 118.80; dues 13; total deductions 54 + 16.20 + 118.80 + 13 = 202; net 1,080 - 202 = $878.", "$878"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A time record shows a shift of 6 h 30 min entered as 6.3 hours. At a wage of $22/h, the pay is calculated as 6.3 x 22 = $138.60. Find the error and give the correct pay.",
    answer: "$143 - the shift is 6.5 h, not 6.3 h", accept: ["30 minutes is 0.5 of an hour, not 0.3 - the shift is 6.5 h. Correct pay: 6.5 x 22 = $143.", "$143"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "State one advantage and one disadvantage of SALARY compared with an hourly wage.",
    answer: "Advantage: pay is predictable and the same each period, even in a short or slow week. Disadvantage: extra hours worked usually add nothing to the pay - a long week pays the same as a short one (overtime is typically not paid on salary).", accept: ["Steady pay, but no overtime pay"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(A1) After total deductions of $215 were subtracted, a worker's net pay was $885. Using net pay = gross pay - deductions, what was the gross pay?",
    answer: "$1,100", accept: ["Gross = net + deductions = 885 + 215 = $1,100.", "1100"],
    hints: ["", "", ""],
  },
];
