// Lesson T3U10 L3 - transcribed from curriculum/content/T3U10-income.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U10L3_GOAL =
  "I can explain why gross pay and net pay differ, calculate CPP, EI and income tax deductions when the problem GIVES me the rates, subtract other given deductions, and arrive at net pay - the amount that actually lands in the bank account.";

export const T3U10L3_VOCAB = [
  { term: "Net pay", def: "what is left after all deductions are subtracted from gross pay: net = gross - total deductions. This is the amount paid to the worker." },
  { term: "Deduction", def: "an amount taken off gross pay before the worker is paid: payroll deductions (CPP, EI, income tax) and others such as health plans, union dues, uniforms, charitable donations." },
  { term: "CPP (Canada Pension Plan)", def: "a payroll deduction that funds retirement pensions. The rate is set by the federal government and changes by legislation - in every problem here, the rate is GIVEN." },
  { term: "EI (Employment Insurance)", def: "a payroll deduction that funds benefits for workers who lose a job. Like CPP, its rate is set by government and is always GIVEN in the problem. Income tax is the third government deduction, also computed here only from a given rate." },
];

export const T3U10L3_TEACHING = {
  workedExample:
    "A worker's gross pay is $1,000. The problem gives these deduction rates: CPP 5%, EI 2%, income tax 10%. Find each deduction and the net pay. Step 1: CPP = 5% of 1,000 = $50. (The rate is given in the problem - CPP rates are set by government and change, so they are never memorized for this course.) Step 2: EI = 2% of 1,000 = $20. Income tax = 10% of 1,000 = $100. Step 3: Total deductions = 50 + 20 + 100 = $170. Step 4: Net pay = 1,000 - 170 = $830. Pay stub model: GROSS $1,000 -> less CPP $50, less EI $20, less income tax $100 -> NET $830. Say it plainly: gross is what you EARN; net is what you KEEP. The gap is not an error - it pays for pensions, insurance against job loss, and public services. And notice what this lesson is NOT: nobody here fills in a personal income tax form or return. We calculate deduction amounts from given rates - nothing more.",
  selfExplanation: {
    prompt: "Net pay is smaller than gross pay because...",
    choices: [
      "Deductions are subtracted from gross pay before the worker is paid",
      "Employers round pay down to even numbers",
      "Because gross pay is calculated after the deductions are removed",
    ],
    answer: "Deductions are subtracted from gross pay before the worker is paid",
  },
  paired: "Gross pay $800; given rates: CPP 5%, income tax 10% (no EI in this problem). Find the net pay. -> CPP 40; tax 80; net = 800 - 120 = $680",
  faded:
    "\"Gross $950; income tax at a given rate of 12% = $114; net = 950 - ___ = $___\" -> 114; 836",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 1100],
      axisLabels: { y: "Amount ($)" },
      bars: [{ label: "Gross pay", value: 1000, tone: "a" }, { label: "CPP", value: 50 }, { label: "EI", value: 20 }, { label: "Income tax", value: 100 }, { label: "Net pay", value: 830, tone: "result" }],
      caption: "The pay stub as amounts: gross pay is $1,000. The deductions are $50 for CPP, $20 for EI and $100 for income tax — $170 taken off in total. The green bar is what is left: net pay of $830.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 900],
      axisLabels: { y: "Amount ($)" },
      bars: [{ label: "Gross pay", value: 800, tone: "a" }, { label: "CPP", value: 40 }, { label: "Income tax", value: 80 }, { label: "Net pay", value: 680, tone: "result" }],
      caption: "This stub's amounts: gross pay is $800, with $40 taken off for CPP and $80 for income tax. The green bar is what is left: net pay of $680.",
    } satisfies VisualSpec,
  },
};

export const T3U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Gross pay is $900. The CPP rate given in this problem is 5%. What is the CPP deduction?",
    answer: "$45", accept: ["$45.00", "0.05 x 900 = $45"],
    hints: [
      "Is CPP a flat amount here or a percent - and of what?",
      "Stub line: CPP = given rate x gross. Write 5% as 0.05.",
      "Set up 0.05 x 900 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Gross pay ($)", "CPP deduction ($)"],
      columns: [{ top: "100", bottom: "5" }, { top: "900", bottom: "?" }],
      highlightCol: 1,
      caption: "The given CPP rate: every $100 of gross pay loses $5 to CPP — that is what 5% means. The highlighted column asks the CPP deduction on $900 of gross pay.",
    },
    wrongFeedback:
      "A percent deduction applies the given rate to the GROSS pay. $40 is 5% of 800 - if you got $180, you used the rate on something four times too big.",
  },
  {
    n: 2, type: "short",
    question: "Gross pay is $1,200. The EI rate given in this problem is 1.5%. What is the EI deduction?",
    answer: "$18", accept: ["$18.00", "0.015 x 1,200 = $18"],
    hints: [
      "What decimal is 1.5%? Say it before you calculate.",
      "Stub line: EI = 0.015 x gross.",
      "Set up 0.015 x 1,200 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Gross pay ($)", "EI deduction ($)"],
      columns: [{ top: "100", bottom: "1.50" }, { top: "1,200", bottom: "?" }],
      highlightCol: 1,
      caption: "The given EI rate: every $100 of gross pay loses $1.50 to EI — that is what 1.5% means. The highlighted column asks the EI deduction on $1,200 of gross pay.",
    },
    wrongFeedback:
      "1.5% as a decimal is 0.015, not 0.15. Check by size: 1.5% is a small slice - a deduction of $180 would be 15%.",
  },
  {
    n: 3, type: "mc",
    question: "Net pay is:",
    choices: ["Gross pay plus deductions", "Gross pay minus deductions", "The same as gross pay", "Only the CPP deduction"], answer: "Gross pay minus deductions",
    hints: [
      "Picture the stub: gross at the top, net at the bottom. Is the bottom bigger or smaller?",
      "Net = gross with deductions taken off.",
      "Match the \"minus\" definition.",
    ],
    wrongFeedback:
      "Deductions come OFF the pay before it reaches the worker - the pay stub subtracts them. Option A would pay the worker MORE than they earned.",
  },
  {
    n: 4, type: "short",
    question: "Gross pay is $850. The income tax rate given in this problem is 12%. What is the income tax deduction?",
    answer: "$102", accept: ["$102.00", "0.12 x 850 = $102"],
    hints: [
      "The rate is given - apply it to which amount?",
      "Stub line: tax = 0.12 x 850.",
      "Set up 0.12 x 850 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Gross pay ($)", "Income tax deduction ($)"],
      columns: [{ top: "100", bottom: "12" }, { top: "850", bottom: "?" }],
      highlightCol: 1,
      caption: "The given income tax rate: every $100 of gross pay loses $12 to income tax — that is what 12% means. The highlighted column asks the tax deduction on $850 of gross pay.",
    },
    wrongFeedback:
      "Apply the given rate to the gross: 12% means 0.12 x 850. Note the rate was given in the problem - rates are never supplied from memory in this course.",
  },
  {
    n: 5, type: "short",
    question: "Gross pay is $1,200. Given rates: CPP 5%, EI 2%, income tax 10%. Find all three deductions and the net pay.",
    answer: "CPP $60; EI $24; income tax $120; net pay $996", accept: ["CPP $60; EI $24; income tax $120; total deductions $204; net pay $996."],
    hints: [
      "Three percents, one base. What is the base for all three?",
      "Stub: three lines (5%, 2%, 10% of $1,200), add them, subtract once.",
      "Compute each line, total them, then set up 1,200 - total.",
    ],
    wrongFeedback:
      "Each percent applies to the same gross ($1,200) - then add the three deductions and subtract ONCE. Subtracting them one at a time from shrinking amounts re-prices each later deduction.",
  },
  {
    n: 6, type: "short",
    question: "Ana's gross pay is $760. Deductions: CPP at a given rate of 5%, EI at a given rate of 2%, a health plan charge of $18, and a charitable donation of $5. Find her net pay.",
    answer: "Net pay $683.80", accept: ["CPP $38; EI $15.20; total deductions 38 + 15.20 + 18 + 5 = $76.20; net pay $683.80.", "$683.80"],
    hints: [
      "Sort the four deductions: which are percents to compute, which are amounts already given?",
      "Stub lines: 0.05 x 760; 0.02 x 760; 18; 5.",
      "Compute the two percent lines, add all four, then subtract from 760.",
    ],
    wrongFeedback:
      "Two deductions are percents (compute them from the gross) and two are flat amounts (already given). Mixing the kinds - taking 5% of $18, for instance - scrambles the stub.",
  },
  {
    n: 7, type: "short",
    question: "Karl earns $19 per hour. A spreadsheet calculates his gross pay with the formula: gross = 19 x hours. What gross pay does the spreadsheet show for 32.5 hours?",
    answer: "$617.50", accept: ["617.50", "19 x 32.5 = $617.50"],
    hints: [
      "The formula is gross = 19 x hours. What goes in the hours cell?",
      "Substitute 32.5 for hours - including the half hour.",
      "Set up 19 x 32.5 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Gross pay ($)"],
      columns: [{ top: "1", bottom: "19" }, { top: "32.5", bottom: "?" }],
      highlightCol: 1,
      caption: "The spreadsheet's rate: 1 hour earns $19. The highlighted column asks the gross pay the formula shows for 32.5 hours — the half hour counts.",
    },
    wrongFeedback:
      "The formula multiplies the rate by the hours in the cell. 32.5 hours - the half hour counts: 19 x 32.5, not 19 x 32.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia calculates her net pay as gross + deductions, saying: \"The deductions are listed on my cheque, so they add to it.\" Her gross pay is $900 and her total deductions are $135. Find Mia's mistake and give the correct net pay.",
    answer: "Net pay $765 - deductions are subtracted, not added", accept: ["Deductions are SUBTRACTED - they are amounts taken off before she is paid, not added. Correct net pay: 900 - 135 = $765.", "$765"],
    hints: [
      "Sanity check: can net pay EXCEED gross pay? What does a stub do to deductions?",
      "Stub model: gross at top, deductions subtracted, net at bottom.",
      "Set up 900 - 135 and state the direction error in words.",
    ],
    wrongFeedback:
      "Deductions come OFF the gross - they are amounts taken before Mia is paid, not added to her cheque. Net pay: $900 - $135 = $765. A net larger than the gross ($1,035) is impossible.",
  },
  {
    n: 9, type: "short",
    question: "An employer pays a worker a gross of $1,100. The CPP rate given in this problem is 5%, and the employer must contribute an amount equal to the employee's CPP deduction, on top of the gross pay. How much does the employer contribute, and what is the employer's total cost for this worker?",
    answer: "Employer contributes $55; total cost $1,155", accept: ["Employee CPP = 0.05 x 1,100 = $55, so the employer contributes $55. Total cost = 1,100 + 55 = $1,155.", "$55; $1,155"],
    hints: [
      "Two questions: the employer's own CPP amount, and the employer's total. What is the employee's CPP first?",
      "The match equals the employee's deduction: 0.05 x 1,100. Total cost adds it to the gross.",
      "Compute the CPP, then set up 1,100 + (that amount).",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Gross pay ($)", "CPP deduction ($)"],
      columns: [{ top: "100", bottom: "5" }, { top: "1,100", bottom: "?" }],
      highlightCol: 1,
      caption: "The given CPP rate: every $100 of gross pay loses $5. The highlighted column asks the employee's CPP deduction on $1,100 of gross pay — the employer's contribution, asked for next, matches that amount exactly.",
    },
    wrongFeedback:
      "The employer match EQUALS the employee's CPP - compute the employee's first. The employer's total cost is gross PLUS its own contribution; the employee's net is a different number (gross minus the employee's deductions).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) After deductions totalling $195 were subtracted, Sam's net pay was $780. Using net pay = gross pay - deductions, what was Sam's gross pay?",
    answer: "$975", accept: ["975", "780 + 195 = $975"],
    hints: [
      "In net = gross - deductions, which quantity is unknown - and which number must be the largest?",
      "Rearrange: gross = net + deductions.",
      "Set up 780 + 195 and compute it.",
    ],
    wrongFeedback:
      "Work the formula backwards: gross = net + deductions. Subtracting again (780 - 195) would shrink the net a second time - the gross must be the BIGGEST number in the stub.",
  },
];
