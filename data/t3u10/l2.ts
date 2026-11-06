// Lesson T3U10 L2 - transcribed from curriculum/content/T3U10-income.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U10L2_GOAL =
  "I can calculate gross pay when hours are split into regular and overtime tiers (time and a half, double time), and when pay includes commission (single rate, or base wage plus commission), piecework, tips, bonuses or shift premiums.";

export const T3U10L2_VOCAB = [
  { term: "Overtime", def: "hours beyond the regular threshold (often 40 per week), paid at a higher rate: time and a half = 1.5 x the wage; double time = 2 x the wage." },
  { term: "Commission", def: "pay as a percent of sales: commission = rate x total sales. It may be the whole pay or added to a base wage." },
  { term: "Piecework", def: "pay per item produced, picked or completed: gross = rate per item x number of items." },
  { term: "Shift premium", def: "an extra amount per hour for less-desired shifts (for example nights), added to the base wage; a bonus is a lump-sum extra, and tips are extra amounts given by customers." },
];

export const T3U10L2_TEACHING = {
  workedExample:
    "Noah earns $18/h. His employer pays time and a half for hours beyond 40 in a week. Noah works 44 hours. Find his gross pay. Step 1: Split the hours: 40 regular hours and 44 - 40 = 4 overtime hours. Step 2: Overtime rate = 1.5 x 18 = $27/h. Step 3: Regular pay = 40 x 18 = $720. Overtime pay = 4 x 27 = $108. Step 4: Gross pay = 720 + 108 = $828. Pay table: Regular 40 x $18 = $720; Overtime 4 x $27 = $108; Gross $828. Say it plainly: overtime re-prices ONLY the extra hours. The first 40 stay at the base rate; the premium applies to the hours past the threshold.",
  selfExplanation: {
    prompt: "Only the hours past 40 earn time and a half because...",
    choices: [
      "The premium is a reward for the EXTRA time beyond the regular week",
      "Employers cannot afford to pay 1.5x for all hours",
      "Because overtime hours are paid at the regular rate plus a flat bonus",
    ],
    answer: "The premium is a reward for the EXTRA time beyond the regular week",
  },
  paired: "A wage is $20/h with double time (2x) for hours past 40. A worker logs 43 hours. Gross? -> Regular 40 x 20 = 800; double-time rate 40; 3 x 40 = 120 -> $920",
  faded:
    "\"38 h at $16/h plus 2 h at time and a half ($24/h): gross = (38 x 16) + (2 x ___) = 608 + ___ = $___\" -> 24; 48; 656",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 800],
      axisLabels: { y: "Pay ($)" },
      bars: [{ label: "Regular pay — 40 h x $18", value: 720, tone: "a" }, { label: "Overtime pay — 4 h x $27", value: 108 }],
      caption: "Noah's gross pay in two parts: $720 of regular pay for 40 hours at $18, and $108 of overtime pay for 4 hours at $27. Together they make $828.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 900],
      axisLabels: { y: "Pay ($)" },
      bars: [{ label: "Regular pay — 40 h x $20", value: 800, tone: "a" }, { label: "Double-time pay — 3 h x $40", value: 120 }],
      caption: "The two parts of this gross pay: $800 of regular pay for 40 hours at $20, and $120 of double-time pay for 3 hours at $40. Together they make $920.",
    } satisfies VisualSpec,
  },
};

export const T3U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A worker's regular wage is $20 per hour. Overtime is paid at time and a half. What is the overtime hourly rate?",
    answer: "$30/h", accept: ["$30 per hour", "$30"],
    hints: [
      "\"Time and a half\" is a multiplier - which number does it multiply?",
      "Tier row: overtime rate = base wage x 1.5.",
      "Set up 20 x 1.5 and compute it.",
    ],
    wrongFeedback:
      "Time and a half means 1.5 TIMES the wage - multiply, don't add $1.50 and don't add half an hour's pay to a full hour twice.",
  },
  {
    n: 2, type: "short",
    question: "A worker earns $18/h. In one week she works 38 regular hours plus 4 overtime hours at time and a half. What is her gross pay?",
    answer: "$792", accept: ["$792.00"],
    hints: [
      "Two tiers are named - price each tier before adding. What is the overtime rate?",
      "Pay table: Regular 38 x 18; Overtime 4 x (1.5 x 18).",
      "Compute both rows - 38 x 18 and 4 x 27 - then add.",
    ],
    wrongFeedback:
      "Price the two tiers separately, then add. Paying all 42 hours at $27 over-pays the regular hours; paying all at $18 ignores the premium.",
  },
  {
    n: 3, type: "mc",
    question: "Piecework pay means:",
    choices: ["Paid per hour worked", "Paid per item produced, picked or completed", "Paid a fixed yearly salary", "Paid a percent of sales"], answer: "Paid per item produced, picked or completed",
    hints: [
      "Name what each option counts: hours, items, years, sales.",
      "Piecework counts what comes off the line or out of the field.",
      "Match the per-item option.",
    ],
    wrongFeedback:
      "Each option is one of the unit's methods: A is wage, C is salary, D is commission. Piecework counts ITEMS.",
  },
  {
    n: 4, type: "short",
    question: "A packer is paid piecework at $3.25 per crate and packs 64 crates in a day. What is the gross pay?",
    answer: "$208", accept: ["$208.00"],
    hints: [
      "Which number is the count and which is the rate?",
      "Piecework model: gross = items x rate per item.",
      "Set up 64 x 3.25 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Crates", "Pay ($)"],
      columns: [{ top: "1", bottom: "3.25" }, { top: "64", bottom: "?" }],
      highlightCol: 1,
      caption: "The piecework rate: 1 crate packed earns $3.25. The highlighted column asks the gross pay for 64 crates.",
    },
    wrongFeedback:
      "Piecework multiplies items x rate per item. 64 is the count of crates - it is the multiplier, not an amount of money.",
  },
  {
    n: 5, type: "short",
    question: "A salesperson earns commission only, at a single rate of 6% of sales. This month she sells $8,500 of furniture. What is her gross pay?",
    answer: "$510", accept: ["$510.00"],
    hints: [
      "Commission only - is there a base wage in this item?",
      "Write 6% as a decimal and apply it to the sales.",
      "Set up 0.06 x 8,500 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Sales ($)", "Commission ($)"],
      columns: [{ top: "100", bottom: "6" }, { top: "8,500", bottom: "?" }],
      highlightCol: 1,
      caption: "The commission rate: every $100 of sales earns $6 of commission — that is what 6% means. The highlighted column asks the commission on $8,500 of sales.",
    },
    wrongFeedback:
      "6% as a decimal is 0.06. Using 0.6 prices a 60% commission - move the percent two places, not one.",
  },
  {
    n: 6, type: "short",
    question: "A worker earns a base wage of $500 per week plus commission of 4% on sales. This week's sales are $6,250. What is the gross pay?",
    answer: "$750", accept: ["$750.00"],
    hints: [
      "Two parts make the gross here - what are they?",
      "Commission row: 0.04 x sales. Base row: fixed $500.",
      "Compute the commission, then add 500.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Sales ($)", "Commission ($)"],
      columns: [{ top: "100", bottom: "4" }, { top: "6,250", bottom: "?" }],
      highlightCol: 1,
      caption: "The commission rate: every $100 of sales earns $4 — that is what 4% means. The highlighted column asks this week's commission on $6,250 of sales; the gross pay then adds the given base wage of $500.",
    },
    wrongFeedback:
      "$250 is the COMMISSION only. Gross pay = base wage + commission - the base $500 must be added before the answer is complete.",
  },
  {
    n: 7, type: "short",
    question: "A server works 30 hours at $15.75 per hour and receives $118 in tips. What is the gross pay?",
    answer: "$590.50", accept: ["$590.50 (30 x 15.75 = 472.50; 472.50 + 118 = 590.50)"],
    hints: [
      "The tips sit on top of which calculation?",
      "Wage row: 30 x 15.75. Extras row: + 118.",
      "Compute the wage part, then add the tips.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Wage pay ($)"],
      columns: [{ top: "1", bottom: "15.75" }, { top: "30", bottom: "?" }],
      highlightCol: 1,
      caption: "The server's wage rate: 1 hour earns $15.75. The highlighted column asks the wage pay for 30 hours; the gross pay then adds the given $118 of tips.",
    },
    wrongFeedback:
      "Tips are ADDED to the wage pay. The wage part alone ($472.50) is not the gross when tips are part of the pay.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae worked 44 hours at $16/h. His pay stub shows all 44 hours paid at the regular rate: 44 x 16 = $704. Company policy pays time and a half for hours beyond 40. Find the error and give the correct gross pay.",
    answer: "$736", accept: ["The 4 overtime hours were paid at the regular rate instead of 1.5 x 16 = $24. Correct: 40 x 16 = $640 regular + 4 x 24 = $96 overtime = $736 gross. Jae was underpaid by $32.", "$736 gross"],
    hints: [
      "The arithmetic on the stub is correct - so what ELSE could be wrong? Look at the hours and the policy.",
      "Split the stub's 44 hours into tiers and re-price the overtime tier at 1.5 x 16.",
      "Set up 40 x 16 + 4 x 24, then subtract the stub's $704 to find the shortfall.",
    ],
    wrongFeedback:
      "Only the hours past 40 earn the premium: 40 x $16 = $640 regular, plus 4 overtime hours at 1.5 x $16 = $24, another $96. Correct gross: $736. The stub's multiplication was arithmetically fine - the RATE on the overtime tier was wrong.",
  },
  {
    n: 9, type: "short",
    question: "A night-shift worker earns a base wage of $22/h plus a shift premium of $2/h, and works 30 night hours this week. She also receives a one-time bonus of $150 this month. What is her gross pay for the week including the bonus?",
    answer: "$870", accept: ["$870.00", "(22 + 2) x 30 = 720; 720 + 150 = $870"],
    hints: [
      "Which extra is per hour and which is one-time?",
      "Rate row: base + premium, times hours. Bonus row: added once.",
      "Set up (22 + 2) x 30 + 150 and compute in that order.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Pay at the combined rate ($)"],
      columns: [{ top: "1", bottom: "24" }, { top: "30", bottom: "?" }],
      highlightCol: 1,
      caption: "Each night hour pays the $22 base wage plus the $2 shift premium — $24 in all, the rate in this table. The highlighted column asks the pay for 30 night hours; the gross then adds the given one-time bonus of $150.",
    },
    wrongFeedback:
      "The premium is per HOUR - it joins the rate before multiplying by hours (22 + 2, then x 30). The bonus is a lump sum added once at the end, not per hour.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A piecework worker earned $486 this week at a rate of $2.70 per item. Using gross pay = rate per item x number of items, how many items did the worker complete?",
    answer: "180 items", accept: ["180"],
    hints: [
      "Which quantity in gross = rate x items is unknown here?",
      "Rearrange: items = gross / rate.",
      "Set up 486 / 2.70 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Items", "Gross pay ($)"],
      columns: [{ top: "1", bottom: "2.70" }, { top: "?", bottom: "486" }],
      highlightCol: 1,
      caption: "The piecework rate: 1 item earns $2.70, and the week's gross pay is $486. The highlighted column asks how many items that pay represents — work the rate backwards.",
    },
    wrongFeedback:
      "Rearrange the formula: items = gross pay / rate per item. Multiplying 486 x 2.70 treats the week's pay as if it were a count of items.",
  },
];
