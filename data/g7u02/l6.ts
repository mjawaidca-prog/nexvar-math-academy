// Lesson G7U02 L6 - transcribed from curriculum/content/G7U02-L6-decimal-percent-clinic.md
import type { PracticeItem } from "../u04";

export const G7U02L6_GOAL =
  "I can solve mixed, multi-step problems that combine decimal operations and percents - choosing the right operation and direction at each step, estimating first, and verifying with the inverse operation.";

export const G7U02L6_VOCAB = [
  { term: "Multi-step problem", def: "a problem needing two or more operations in sequence, where each step's answer feeds the next." },
  { term: "Inverse operation", def: "the operation that undoes another: addition undoes subtraction; multiplication checks division; finding-the-part checks finding-the-whole." },
  { term: "Reasonableness", def: "whether an answer fits the estimate and the story: a change amount bigger than the bill fails reasonableness on sight." },
];

export const G7U02L6_TEACHING = {
  workedExample:
    "Notebooks cost $2.75 each. Ben buys 3 and pays with a $10 bill. How much change does he get? Step 1 (plan in words): total cost first (multiplication), then change (subtraction). Write the plan BEFORE touching numbers: cost = 3 x 2.75; change = 10 - cost. Step 2 (estimate): 3 x $3 is about $9, so change is about $1. Step 3 (compute): 3 x 2.75 = 8.25. Change: 10.00 - 8.25 = 1.75. Step 4 (verify): estimate said about $1 - checks out; inverse check: 8.25 + 1.75 = 10.00. Say it plainly: in multi-step problems the operations are not the hard part - choosing them, in order, is. A written plan is the skill this lesson grades.",
  selfExplanation: {
    prompt: "Writing the plan in words first helps because...",
    choices: [
      "It separates the thinking (which operations, in which order) from the computing, so errors are caught at the thinking stage",
      "Teachers like extra writing",
    ],
    answer: "It separates the thinking (which operations, in which order) from the computing, so errors are caught at the thinking stage",
  },
  paired: "Four juice boxes cost $1.85 each; pay with $20 -> plan: cost = 4 x 1.85; change = 20 - cost -> cost $7.40, change $12.60.",
  faded:
    "\"Ribbon: 5 pieces of 1.6 m from a 10 m roll. Plan: used = 5 x 1.6 = ___ m; left = 10 - ___ = ___ m\" -> 8; 8; 2",
};

export const G7U02L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute in order: 6.75 + 3.5 - 2.25 = ___",
    answer: "8", accept: ["8.00", "8.0"],
    hints: [
      "Left to right: what is the first sum?",
      "6.75 + 3.50 = 10.25 (pad the 3.5). Now subtract 2.25 from that.",
      "10.25 - 2.25 = 8.00.",
    ],
  },
  {
    n: 2, type: "short",
    question: "4.8 x 5 = ___",
    answer: "24", accept: ["24.0"],
    hints: [
      "Estimate: about 5 x 5 = 25, a touch less.",
      "48 x 5 = 240; decimal places: 1.",
      "24.0 = 24.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "18.9 / 3 =",
    choices: ["6.3", "63", "0.63", "3.6"], answer: "6.3",
    hints: [
      "Estimate: 18 / 3 = 6 - the answer lives right there; which options does that leave?",
      "Only one option is near 6. Confirm with the check: 6.3 x 3 = 18.9.",
      "6.3. (63 and 0.63 are point-placement failures; 3.6 is a digit swap.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Find 15% of 240.",
    answer: "36",
    hints: [
      "Split 15% into two chunks you own.",
      "10% of 240 = 24; 5% = 12.",
      "24 + 12 = 36.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Notebooks cost $2.75 each. You buy 3 and pay with a $10 bill. How much change do you get?",
    answer: "$1.75", accept: ["1.75"],
    hints: [
      "Plan in words first: what two steps, in what order?",
      "Cost: 3 x 2.75 = 8.25. Change: 10.00 - 8.25.",
      "$1.75. Inverse check: 8.25 + 1.75 = 10.00.",
    ],
  },
  {
    n: 6, type: "short",
    question: "27 is 30% of what number?",
    answer: "90",
    hints: [
      "Direction: 27 is the part; the whole is unknown. 30% is how many 10% chunks?",
      "One 10% chunk = 27 / 3 = 9.",
      "Whole = 10 x 9 = 90. Verify: 30% of 90 = 27.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Estimate, then compute exactly: 9.87 x 4.",
    answer: "39.48", accept: ["Estimate about 40; exact 39.48", "About 40; 39.48"],
    hints: [
      "Round 9.87 to a friendly neighbour for the estimate.",
      "Exact: 987 x 4 = 3,948; decimal places: 2.",
      "39.48 - close to the estimate of 40, as it must be.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev computes 0.6 x 0.5 = 3.0. He says: \"6 x 5 = 30, and I moved the point one place because the numbers have decimals.\" Find Dev's mistake and give the correct product.",
    answer: "0.3", accept: ["Dev misplaced the decimal point. BOTH factors donate a decimal place: 1 + 1 = 2 places, so 30 -> 0.30 = 0.3. The reasonableness check agrees: 0.6 x 0.5 takes half of 0.6, which must be SMALLER than 0.6 - 3.0 is bigger than both factors.", "0.30"],
    hints: [
      "Before rules: half of 0.6 - can it be 3.0? What size must the answer be?",
      "Count decimal places in 0.6 and in 0.5 and add the counts.",
      "2 places: 6 x 5 = 30 -> 0.30.",
    ],
    wrongFeedback:
      "Both factors donate their decimal places: 0.6 x 0.5 has 1 + 1 = 2 places, so 6 x 5 = 30 -> 0.30 = 0.3. Reasonableness agrees: half of 0.6 must be smaller than 0.6.",
  },
  {
    n: 9, type: "short",
    question: "In a survey of 120 people, 45% say they prefer tea. How many people prefer tea?",
    answer: "54 people", accept: ["54"],
    hints: [
      "Direction: whole (120) given, part unknown - chunk it.",
      "10% of 120 = 12; build 45% as 40% + 5%: 48 + 6.",
      "54 people.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass, two-step",
    question:
      "Sara has $64.50. She spends 20% of it. How much money does she have left? Show both steps.",
    answer: "$51.60", accept: ["51.60", "Spent $12.90; 64.50 - 12.90 = $51.60 left"],
    hints: [
      "Plan in words: which step is the percent step, and what does the second step do with its answer?",
      "Percent step: 10% of 64.50 = 6.45 (one tenth - shift the digits). Double it for 20%.",
      "Spent 12.90; left = 64.50 - 12.90 = 51.60. Verify: 51.60 + 12.90 = 64.50.",
    ],
  },
];
