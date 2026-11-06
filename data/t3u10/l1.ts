// Lesson T3U10 L1 - transcribed from curriculum/content/T3U10-income.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U10L1_GOAL =
  "I can read a time schedule and total the hours in decimal form, calculate gross pay for an hourly wage, convert a yearly salary into monthly, weekly and biweekly pay, and state what contract pay is and how it is scheduled.";

export const T3U10L1_VOCAB = [
  { term: "Wage", def: "pay per hour worked: gross pay = hourly wage x hours worked." },
  { term: "Salary", def: "a fixed yearly amount, paid in equal instalments (monthly = / 12, biweekly = / 26, weekly = / 52), whatever the exact hours." },
  { term: "Contract pay", def: "a fixed amount for a whole job, agreed in advance and paid on completion or in instalments." },
  { term: "Gross pay", def: "the full amount earned BEFORE any deductions are taken off." },
];

export const T3U10L1_TEACHING = {
  workedExample:
    "Amara's schedule: Monday 4 h, Wednesday 5 h 30 min, Friday 6 h 15 min. Find her total time in decimal hours. Step 1: Convert each shift's minutes to a decimal part of an hour: 30 min = 30/60 = 0.5 h; 15 min = 15/60 = 0.25 h. Step 2: The shifts are 4 h, 5.5 h, 6.25 h. Step 3: Total = 4 + 5.5 + 6.25 = 15.75 h. On the pay table: Mon 4 h 0 min -> 4.00; Wed 5 h 30 min -> 5.50; Fri 6 h 15 min -> 6.25; total 15.75. Say it plainly: minutes are sixtieths of an hour, not hundredths. The decimal part is minutes / 60 - never the minutes copied after the point.",
  selfExplanation: {
    prompt: "6 hours 15 minutes is 6.25 hours because...",
    choices: [
      "15 minutes is one quarter of an hour, and a quarter is 0.25",
      "You always write the minutes after the decimal point",
      "Because 15 minutes is 15 hundredths of an hour",
    ],
    answer: "15 minutes is one quarter of an hour, and a quarter is 0.25",
  },
  paired: "Total these shifts in decimal hours: 7 h 30 min and 8 h 45 min. -> 7.5 + 8.75 = 16.25 h",
  faded:
    "\"5 h 30 min + 4 h 15 min: decimals are 5.5 and ___; total = ___ h\" -> 4.25; 9.75",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 7],
      axisLabels: { y: "Hours" },
      bars: [{ label: "Mon", value: 4 }, { label: "Wed", value: 5.5 }, { label: "Fri", value: 6.25 }],
      caption: "Amara's three shifts as decimal hours: Monday 4 hours, Wednesday 5.5 hours, and Friday 6.25 hours. Added together they make 15.75 hours.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "Hours" },
      bars: [{ label: "Shift 1", value: 7.5 }, { label: "Shift 2", value: 8.75 }],
      caption: "The two shifts in decimal hours: 7.5 hours and 8.75 hours. Their total is 16.25 hours.",
    } satisfies VisualSpec,
  },
};

export const T3U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A schedule shows: Tuesday 3 h, Thursday 4 h 30 min, Saturday 5 h 45 min. What is the total time worked, in decimal hours?",
    answer: "13.25 h", accept: ["13.25 hours", "13.25"],
    hints: [
      "Which shifts have minutes attached? Convert those first.",
      "Pay table: 5 h 30 min -> 5.50; 6 h 15 min -> 6.25.",
      "Set up 4 + 5.5 + 6.25 and add.",
    ],
    wrongFeedback:
      "15.45 h means you wrote the minutes after the decimal point. Minutes are sixtieths: 30 min = 0.5 h and 15 min = 0.25 h.",
  },
  {
    n: 2, type: "short",
    question: "Liam earns a wage of $16.50 per hour and works 24 hours this week. What is his gross pay?",
    answer: "$396", accept: ["$396.00"],
    hints: [
      "Wage = rate x what?",
      "Fill the pay table row: rate $16.50, hours 24.",
      "Set up 16.50 x 24 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Pay ($)"],
      columns: [{ top: "1", bottom: "16.50" }, { top: "24", bottom: "?" }],
      highlightCol: 1,
      caption: "Liam's wage rate: 1 hour earns $16.50. The highlighted column asks his gross pay for 24 hours at that rate.",
    },
    wrongFeedback:
      "Wage pay multiplies rate x hours. Adding them (16.50 + 24) prices neither the hours nor the rate.",
  },
  {
    n: 3, type: "mc",
    question: "Which job is commonly paid by SALARY?",
    choices: ["A server earning an hourly wage plus tips", "An office administrator paid $52,000 per year", "An orchard worker paid per bin picked", "A car salesperson paid a percent of sales"], answer: "An office administrator paid $52,000 per year",
    hints: [
      "Name the method in each option before choosing: tips, yearly, per bin, percent of sales.",
      "Salary is the method paid per YEAR.",
      "Match the per-year option.",
    ],
    wrongFeedback:
      "Each option names a different method from the outcome list. Salary is the fixed yearly amount - look for the per-YEAR figure, not per hour, per item, or per sale.",
  },
  {
    n: 4, type: "short",
    question: "A salary is $62,400 per year, paid monthly. What is the monthly pay?",
    answer: "$5,200", accept: ["$5,200.00"],
    hints: [
      "How many monthly instalments fit in one year?",
      "Salary model: yearly amount split into 12 equal parts.",
      "Set up 62,400 / 12 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Instalments", "Pay ($)"],
      columns: [{ top: "1", bottom: "?" }, { top: "12", bottom: "62,400" }],
      highlightCol: 0,
      caption: "A $62,400 yearly salary split into 12 equal monthly instalments. The highlighted column asks the pay in each single instalment.",
    },
    wrongFeedback:
      "Monthly means 12 equal instalments in a year. Dividing by 52 would give the WEEKLY amount - check which period the question asks for.",
  },
  {
    n: 5, type: "short",
    question: "A landscaper contracts to build a fence for a fixed $2,400, paid in 3 equal instalments. How much is each instalment?",
    answer: "$800", accept: ["$800.00"],
    hints: [
      "Is this pay for hours, for a year, or for a job?",
      "Contract model: fixed total split into equal instalments.",
      "Set up 2,400 / 3 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Instalments", "Amount ($)"],
      columns: [{ top: "1", bottom: "?" }, { top: "3", bottom: "2,400" }],
      highlightCol: 0,
      caption: "The $2,400 fence contract split into 3 equal instalments. The highlighted column asks the amount of each single instalment.",
    },
    wrongFeedback:
      "A contract total is split into equal instalments - divide the job price by the number of instalments. Hours do not enter a contract calculation.",
  },
  {
    n: 6, type: "short",
    question: "Shifts this week: 7 h 30 min, 6 h 45 min, 8 h. The wage is $15 per hour. Find (a) the total time in decimal hours and (b) the gross pay.",
    answer: "(a) 22.25 h (b) $333.75", accept: ["(a) 22.25 h (7.5 + 6.75 + 8) (b) $333.75 (22.25 x 15)", "22.25 h; $333.75"],
    hints: [
      "Two parts: what must be true of the hours before you can multiply?",
      "Convert: 30 min -> 0.5; 45 min -> 0.75; then total, then x $15.",
      "Set up (7.5 + 6.75 + 8) x 15 in two steps and compute each.",
    ],
    wrongFeedback:
      "Part (b) needs part (a)'s DECIMAL total. If you multiplied 22 h 15 min as 22.15 h, the minutes were never converted - 45 min is 0.75 h.",
  },
  {
    n: 7, type: "short",
    question: "A salary of $57,200 per year is paid biweekly (every two weeks). What is each payment?",
    answer: "$2,200", accept: ["$2,200.00"],
    hints: [
      "Biweekly = every two weeks. How many two-week periods in 52 weeks?",
      "Salary model with 26 instalments.",
      "Set up 57,200 / 26 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Instalments", "Pay ($)"],
      columns: [{ top: "1", bottom: "?" }, { top: "26", bottom: "57,200" }],
      highlightCol: 0,
      caption: "A $57,200 yearly salary split into 26 equal biweekly instalments. The highlighted column asks the pay in each single instalment.",
    },
    wrongFeedback:
      "Biweekly means 26 payments a year, not 24 - 'twice a month' would be semi-monthly. Count the pay periods first.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Devon works 5 h 30 min and records it as 5.3 hours. He calculates his pay as 5.3 x $18 = $95.40. Find Devon's mistake and give the correct pay.",
    answer: "$99.00 - the shift is 5.5 h, not 5.3 h", accept: ["30 minutes is 0.5 of an hour, not 0.3: the shift is 5.5 h. Correct pay: 5.5 x 18 = $99.00.", "$99.00"],
    hints: [
      "Sanity check: is half an hour closer to 0.3 or 0.5 of an hour?",
      "On the pay table, 30 min sits at 30/60 of the hour row.",
      "Rewrite the shift as 5.5 h, set up 5.5 x 18, and compare with $95.40.",
    ],
    wrongFeedback:
      "Minutes divide by 60: 30 minutes is 0.5 of an hour, not 0.3. The shift is 5.5 h, so the pay is 5.5 x $18 = $99.00. The digit after the decimal point is not the minute count.",
  },
  {
    n: 9, type: "short",
    question: "Rosa is offered the same job two ways: an hourly wage of $19/h for a 40-hour week, 52 weeks a year - or a salary of $38,000 per year. Which offer pays more over a full year, and by how much?",
    answer: "The hourly wage, by $1,520", accept: ["The hourly wage. Wage year: 19 x 40 x 52 = $39,520. That is $39,520 - $38,000 = $1,520 more than the salary.", "The hourly wage pays $1,520 more"],
    hints: [
      "The two offers are stated in different periods - what single period settles it?",
      "Wage year = rate x hours/week x weeks. Salary is already yearly.",
      "Set up 19 x 40 x 52, then subtract 38,000.",
    ],
    wrongFeedback:
      "Convert the wage offer to a YEAR before comparing - comparing $19 with $38,000 compares an hour with a year. Hours in the year: 40 x 52 = 2,080.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) Priya's gross pay for the week was $612. Her wage is $17 per hour, with no overtime. Using gross pay = wage x hours, how many hours did she work?",
    answer: "36 h", accept: ["36 hours", "36"],
    hints: [
      "Which quantity in gross = wage x hours is unknown here?",
      "Rearrange the formula: the unknown is isolated by dividing both sides by the wage.",
      "Set up 612 / 17 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Gross pay ($)"],
      columns: [{ top: "1", bottom: "17" }, { top: "?", bottom: "612" }],
      highlightCol: 1,
      caption: "Priya's wage rate: 1 hour earns $17, and her gross pay is $612. The highlighted column asks how many hours that pay represents — work the rate backwards.",
    },
    wrongFeedback:
      "The formula must be rearranged: hours = gross pay / wage. Multiplying 612 x 17 treats the pay as if it were hours.",
  },
];
