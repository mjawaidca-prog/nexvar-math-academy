// Lesson T3U10 L4 - transcribed from curriculum/content/T3U10-income.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U10L4_GOAL =
  "I can take any pay situation from this unit - wage, salary, contract, commission, piecework, overtime, extras, deductions - choose the right model without being told which it is, and carry a paycheque all the way from schedule to net pay.";

export const T3U10L4_VOCAB = [
  { term: "Gross pay", def: "everything earned before deductions (L1)." },
  { term: "Net pay", def: "gross minus total deductions (L3)." },
  { term: "Time and a half / double time", def: "overtime rates of 1.5x and 2x the base wage (L2)." },
];

export const T3U10L4_TEACHING = {
  workedExample:
    "Worked example 1. A payslip shows gross pay of $880. Listed deductions: CPP at a given rate of 5% shown as $40, EI at a given rate of 2% shown as $17.60, income tax at a given rate of 10% shown as $88, and net pay shown as $734.40. Something is wrong - find it before trusting the net. Step 1: Check each percent line against the gross: CPP should be 0.05 x 880 = $44, not $40. EI: 0.02 x 880 = $17.60 (correct). Tax: 0.10 x 880 = $88 (correct). Step 2: Correct deductions = 44 + 17.60 + 88 = $149.60. Correct net = 880 - 149.60 = $730.40. Step 3: The printed net ($734.40) used the wrong CPP - a $4.00 error riding through the stub. Worked example 2. A worker earns $21/h and works 36 hours a week. She uses a spreadsheet to test a raise to $22.50/h before asking for it. Current gross: 21 x 36 = $756. With the raise: 22.50 x 36 = $810. The raise is worth $54 more per week - the \"what if\" number she takes into the conversation. Say it plainly: in the clinic, the first skill is verification - check every given figure against its own rule before you build on it.",
  selfExplanation: {
    prompt: "Checking a payslip line by line works because...",
    choices: [
      "Every deduction line claims to follow a rule (rate x gross, or a stated flat amount), and each claim can be tested",
      "Payslips are usually wrong",
      "Because the net pay line is always calculated correctly",
    ],
    answer: "Every deduction line claims to follow a rule (rate x gross, or a stated flat amount), and each claim can be tested",
  },
  paired: "Test this line: gross $720, EI at a given rate of 2% shown as $14.40. -> 0.02 x 720 = $14.40 -> the line is correct",
  faded:
    "\"Gross $720; tax at a given 10% = $72; CPP at a given 5% = $___; net with only these two deductions = 720 - (72 + ___) = $___\" -> 36; 36; 612",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 900],
      axisLabels: { y: "Amount ($)" },
      bars: [{ label: "Gross pay", value: 880, tone: "a" }, { label: "CPP — as shown", value: 40 }, { label: "EI — as shown", value: 17.6 }, { label: "Income tax — as shown", value: 88 }, { label: "Net pay — as shown", value: 734.4 }],
      caption: "The payslip exactly as printed: gross pay $880, with CPP shown as $40, EI shown as $17.60 and income tax shown as $88, leaving net pay shown as $734.40. Checking each line against its given rate exposes the slip: 5% of $880 is $44, not $40, so the correct net pay is $730.40.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Gross pay ($)", "EI deduction ($)"],
      columns: [{ top: "100", bottom: "2" }, { top: "720", bottom: "14.40" }],
      caption: "Testing the payslip line: at the given rate of 2%, every $100 of gross pay loses $2 to EI. On $720 of gross pay the deduction is $14.40 — the line on the slip is correct.",
    } satisfies VisualSpec,
  },
};

export const T3U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which job is commonly CONTRACT work?",
    choices: ["An electrician hired to rewire a house for one fixed price", "A cashier paid by the hour", "A teacher paid a yearly salary", "A server paid a wage plus tips"], answer: "An electrician hired to rewire a house for one fixed price",
    hints: [
      "Which option prices a whole JOB with one fixed total?",
      "Match each option to a method from the closed list: wage, salary, contract, commission, piecework.",
      "The fixed-price whole-job option is the contract.",
    ],
    wrongFeedback:
      "Contract pay prices the JOB - a fixed total agreed before the work starts. The other options price hours (wage), a year (salary), and hours plus customer extras (wage and tips).",
  },
  {
    n: 2, type: "short",
    question: "A shift schedule shows: Tuesday 5 h 45 min, Thursday 6 h 30 min. What is the total time in decimal hours?",
    answer: "12.25 h", accept: ["12.25 hours", "12.25"],
    hints: [
      "Convert each shift's minutes first - what are 45 and 30 minutes as decimals?",
      "Pay table: 5.75 and 6.50.",
      "Set up 5.75 + 6.5 and add.",
    ],
    wrongFeedback:
      "45 min = 0.75 h and 30 min = 0.5 h. A total of 11.75 h means both shifts' minutes were copied, not converted (5.45 + 6.30); 11.95 h or 12.05 h means one shift was copied.",
  },
  {
    n: 3, type: "short",
    question: "A salary is $46,800 per year, paid biweekly. What is each payment?",
    answer: "$1,800", accept: ["$1,800.00", "46,800 / 26 = $1,800"],
    hints: [
      "How many biweekly periods in a year?",
      "Salary model: yearly / periods, with 26 periods.",
      "Set up 46,800 / 26 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Instalments", "Pay ($)"],
      columns: [{ top: "1", bottom: "?" }, { top: "26", bottom: "46,800" }],
      highlightCol: 0,
      caption: "A $46,800 yearly salary split into 26 equal biweekly instalments. The highlighted column asks the pay in each single instalment.",
    },
    wrongFeedback:
      "Biweekly = 26 payments. Dividing by 12 prices monthly pay; dividing by 24 assumes exactly two payments every month.",
  },
  {
    n: 4, type: "short",
    question: "A worker earns $17.50/h. She works 40 regular hours, plus 3 hours on a statutory holiday paid at double time. What is her gross pay?",
    answer: "$805", accept: ["$805.00", "Regular 40 x 17.50 = 700; double-time rate 35; 3 x 35 = 105; 700 + 105 = $805"],
    hints: [
      "Two tiers again: which hours are double time, and what is that rate?",
      "Pay table: 40 x 17.50 and 3 x (2 x 17.50).",
      "Compute both rows and add.",
    ],
    wrongFeedback:
      "Double time re-prices only the 3 holiday hours, at 2 x 17.50 = $35. The regular 40 stay at $17.50 - tier the hours first.",
  },
  {
    n: 5, type: "short",
    question: "A salesperson earns a base wage of $420 per week plus commission at 5% of sales. This week's sales are $7,400. What is the gross pay?",
    answer: "$790", accept: ["$790.00", "Commission 0.05 x 7,400 = 370; 420 + 370 = $790"],
    hints: [
      "Two parts: what is fixed, and what is a percent of sales?",
      "Rows: base 420; commission 0.05 x 7,400.",
      "Compute the commission row, then add the base.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Sales ($)", "Commission ($)"],
      columns: [{ top: "100", bottom: "5" }, { top: "7,400", bottom: "?" }],
      highlightCol: 1,
      caption: "The commission rate: every $100 of sales earns $5 — that is what 5% means. The highlighted column asks the commission on $7,400 of sales; the gross pay then adds the given base wage of $420.",
    },
    wrongFeedback:
      "$370 is the commission alone. Base wage + commission - both rows belong in the gross.",
  },
  {
    n: 6, type: "short",
    question: "Gross pay is $1,250. Deductions: CPP at a given rate of 4%, EI at a given rate of 2%, income tax at a given rate of 12%, and union dues of $14. Find the net pay.",
    answer: "Net pay $1,011", accept: ["CPP $50; EI $25; tax $150; total deductions 50 + 25 + 150 + 14 = $239; net pay $1,011.", "$1,011"],
    hints: [
      "Sort the deductions: three percents of the gross, one flat amount.",
      "Stub lines: 0.04 x 1,250; 0.02 x 1,250; 0.12 x 1,250; 14.",
      "Compute the three percent lines, total all four, subtract from 1,250.",
    ],
    wrongFeedback:
      "The three percents all apply to the SAME gross ($1,250), and the dues are a flat add-on to the deduction total. Subtracting each percent from what's left after the previous one changes every base.",
  },
  {
    n: 7, type: "short",
    question: "State one advantage and one disadvantage of earning income by COMMISSION instead of by hourly wage.",
    answer: "Advantage: earnings can grow with sales, so a strong seller can out-earn a fixed wage, and effort is rewarded directly. Disadvantage: income is unpredictable - a slow month can pay far less than a wage, with no guaranteed minimum from sales alone.", accept: ["Can earn more, but pay is not guaranteed"],
    hints: [
      "Think of a month with almost no sales: what happens to each pay type?",
      "Commission rises and falls with sales; a wage depends on hours.",
      "Write one sentence for the upside of percent-of-sales pay and one for the risk.",
    ],
    wrongFeedback:
      "An advantage and a disadvantage must both be about the METHOD (percent of sales), not about a particular job. Predictability versus earning potential is the core trade-off.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A payslip shows: gross pay $950; CPP at a given rate of 5% shown as $40; EI at a given rate of 2% shown as $19.00; income tax at a given rate of 10% shown as $95; net pay shown as $796. Find the error and give the correct net pay.",
    answer: "Correct net pay $788.50 - the CPP line should be $47.50, not $40", accept: ["The CPP line is wrong: 5% of 950 is $47.50, not $40. Correct deductions: 47.50 + 19.00 + 95 = $161.50. Correct net pay: 950 - 161.50 = $788.50.", "$788.50"],
    hints: ["Don't trust any line - test each percent line against the gross first.", "Recompute: 0.05 x 950, 0.02 x 950, 0.10 x 950. One disagrees with the stub.", "Rebuild: correct the faulty line, total the deductions, subtract from 950."],
    wrongFeedback:
      "Check every line against its own rule: CPP at 5% of $950 is $47.50, not the $40 printed (the EI and tax lines check out). Correct deductions: 47.50 + 19.00 + 95 = $161.50; correct net pay: $950 - $161.50 = $788.50. The printed net was consistent with the wrong CPP line, which is why checking only the final subtraction misses it.",
  },
  {
    n: 9, type: "short",
    question: "A worker earns $18/h and works 32 hours per week. Using a spreadsheet model (gross = rate x hours), she tests a raise to $19.50/h. How much MORE gross pay per week would the raise give her?",
    answer: "$48 more per week", accept: ["$48", "Current 18 x 32 = 576; with raise 19.50 x 32 = 624; 624 - 576 = $48 more per week"],
    hints: [
      "The question wants a DIFFERENCE between two worlds. Build both.",
      "Spreadsheet rows: 18 x 32 and 19.50 x 32.",
      "Compute both grosses, then subtract the smaller from the larger.",
    ],
    wrongFeedback:
      "Compute BOTH weeks and subtract - the question asks for the GAIN, not the new gross. 624 alone answers a question that wasn't asked.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A salesperson's gross pay for the week was $1,240. It consists of a base salary of $800 plus commission at a given rate of 5% of her total sales. Using gross = base + (rate x sales), what were her total sales?",
    answer: "$8,800", accept: ["Commission = 1,240 - 800 = 440; sales = 440 / 0.05 = $8,800", "8800"],
    hints: [
      "The unknown is SALES, buried under two operations. Peel them off in reverse: first the base, then the percent.",
      "Commission = gross - base. Sales = commission / rate.",
      "Set up (1,240 - 800) / 0.05 and compute it.",
    ],
    wrongFeedback:
      "Two isolations: first peel the base off the gross to find the commission, then divide by the rate to undo the percent. Taking 5% of $1,240 prices a commission on the pay itself.",
  },
];
