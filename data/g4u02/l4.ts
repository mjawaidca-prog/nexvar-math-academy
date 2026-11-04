// Lesson G4U02 L4 - transcribed from curriculum/content/G4U02-add-subtract.md
import type { PracticeItem } from "../u04";

export const G4U02L4_GOAL =
  "I can solve money problems with the standard algorithm - totals, sale prices, change and amounts still needed - estimating first and writing every answer with a dollar sign and two decimal places.";

export const G4U02L4_VOCAB = [
  { term: "Total", def: "the full amount when costs are added together." },
  { term: "Change", def: "the money you get back when you pay more than the cost: money given - cost." },
  { term: "Sale price", def: "the cost after an amount is taken off: regular price - amount saved." },
  { term: "Still needed", def: "the gap between a goal and what you have: goal - amount raised so far." },
];

export const G4U02L4_TEACHING = {
  workedExample:
    "You buy a book for $12.75 and a game for $8.49, and you pay with $25.00. Step 1 (total): estimate 13 + 8 = 21. Exact: 12.75 + 8.49 = $21.24. Step 2 (change): change is money given - cost = 25.00 - 21.24 = $3.76. Step 3 (check): 21.24 + 3.76 = 25.00. The estimate (about 21, so change about 4) agrees. Say it plainly: two-step money problems are just the L1 and L2 algorithms wearing a story. Decide the ORDER from the meaning: you cannot find change before you know the total.",
  selfExplanation: {
    prompt: "Change is found by subtracting the total from the money given because...",
    choices: [
      "Change is what is left of your money after the cost is taken out of it",
      "Change always uses the bigger number first, no matter the story",
    ],
    answer: "Change is what is left of your money after the cost is taken out of it",
  },
  paired: "A hat costs $14.60 and gloves cost $9.35. You pay with $30.00. Find the total and the change. -> Total $23.95; change 30.00 - 23.95 = $6.05",
  faded:
    "\"Total of $7.85 + $5.49 is $13.34. Change from $20.00: 20.00 - 13.34 = ___\" -> $6.66",
};

export const G4U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "$6.35 + $2.80 = ___",
    answer: "$9.15", accept: ["9.15"],
    hints: [
      "Estimate: about $9. Which column regroups?",
      "The tenths column passes 9: 3 + 8 = 11 tenths.",
      "Tenths give 1 with 1 regrouped into the ones.",
    ],
    wrongFeedback:
      "Align the points: hundredths 5 + 0 = 5; tenths 3 + 8 = 11 (write 1, regroup 1 one); ones 6 + 2 + 1 = 9.",
  },
  {
    n: 2, type: "short",
    question: "$20.00 - $13.27 = ___",
    answer: "$6.73", accept: ["6.73"],
    hints: [
      "Money left is a subtraction. Estimate: about 20 - 13 = 7.",
      "Every column trades here - rewrite 20.00 after the chain as 19.9(10).",
      "Subtract each column using the traded digits: ones are 9, not 0.",
    ],
    wrongFeedback:
      "The trade chain turns 20.00 into 1 ten, 9 ones, 9 tenths, 10 hundredths: 10 - 7 = 3; 9 - 2 = 7; 9 - 3 = 6; 1 - 1 = 0.",
  },
  {
    n: 3, type: "mc",
    question: "A pen costs $3.45 and a notebook costs $5.60. What is the total cost?",
    choices: ["$8.05", "$9.05", "$9.15", "$2.15"], answer: "$9.05",
    hints: [
      "Total means add. Estimate first: about 3 + 6 = 9.",
      "Add the tenths column carefully: 4 + 6 makes exactly 10 tenths.",
      "Ten tenths trade for 1 one. Ones: 3 + 5 + 1.",
    ],
    wrongFeedback:
      "Tenths: 4 + 6 = 10 tenths = 1 dollar exactly - regroup it. 3.45 + 5.60 = 9.05. A forgot the regrouped dollar; D subtracted instead of adding.",
  },
  {
    n: 4, type: "short",
    question: "Sara buys juice for $4.28 and a muffin for $3.75. She pays with a $10.00 bill. How much change does she get?",
    answer: "$1.97", accept: ["1.97"],
    hints: [
      "Change needs the total first. Find the total cost.",
      "Total: 8.03. Now subtract it from 10.00 - the chain trades through the zeros.",
      "10.00 becomes 9.9(10) for the decimals: hundredths 10 - 3, tenths 9 - 0, ones 9 - 8.",
    ],
    wrongFeedback:
      "Two steps: total 4.28 + 3.75 = 8.03; change 10.00 - 8.03 = 1.97. If you subtracted only one item from $10, you skipped the total step.",
  },
  {
    n: 5, type: "short",
    question: "A jacket costs $78.99. It is on sale for $15.50 less. What is the sale price?",
    answer: "$63.49", accept: ["63.49"],
    hints: [
      "'Less' prices are found by which operation? Estimate the answer.",
      "Align the points; check each column for trades (there are none).",
      "Subtract column by column from the hundredths.",
    ],
    wrongFeedback:
      "'$15.50 less' means subtract: 78.99 - 15.50. Hundredths 9 - 0 = 9; tenths 9 - 5 = 4; ones 8 - 5 = 3; tens 7 - 1 = 6. No trades needed.",
  },
  {
    n: 6, type: "short",
    question: "Three items cost $12.25, $7.99 and $25.50. What is the total cost?",
    answer: "$45.74", accept: ["45.74"],
    hints: [
      "Add the first two prices. Which columns regroup?",
      "First sum: 20.24. Add the third price to it.",
      "Second addition: hundredths 4 + 0, tenths 2 + 5, ones 0 + 5, tens 2 + 2.",
    ],
    wrongFeedback:
      "Add two at a time: 12.25 + 7.99 = 20.24; 20.24 + 25.50 = 45.74. In the first addition both decimal columns regroup - do not rush it.",
  },
  {
    n: 7, type: "short",
    question: "$105.60 - $47.85 = ___",
    answer: "$57.75", accept: ["57.75"],
    hints: [
      "Estimate: 106 - 48 is about 58. Which columns need trades?",
      "Three columns trade in a chain: hundredths, tenths, ones.",
      "Work right to left with traded digits: 10 - 5; 15 - 8; 14 - 7; 9 - 4.",
    ],
    wrongFeedback:
      "Hundredths 0 - 5: trade -> 10 - 5 = 5. Tenths: 5 - 8 after lending: trade -> 15 - 8 = 7. Ones: 4 - 7 after lending: trade -> 14 - 7 = 7. Tens: 9 - 4 = 5 after lending. Check: 57.75 + 47.85 = 105.60.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai buys a snack for $3.65 and pays with a $5.00 bill. The cashier gives him $2.35 in change. Show that the cashier made a mistake, and give the correct change.",
    answer: "$1.35", accept: ["Correct change: 5.00 - 3.65 = $1.35. The cashier's $2.35 is wrong - check: 3.65 + 2.35 = 6.00, not 5.00, so the change cannot be right; she overpaid Kai by $1.00. With the correct change, 3.65 + 1.35 = 5.00.", "The correct change is $1.35"],
    hints: [
      "Test the cashier's change: add cost + change. Must it equal $5.00?",
      "3.65 + 2.35 = 6.00 - too much. The change is too big by exactly $1.00.",
      "Compute 5.00 - 3.65 with the trade chain (5.00 -> 4.9(10)) and verify by adding back.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A class needs $500 for a field trip. They raised $286.75 in the fall and $198.50 in the spring. How much more money do they need?",
    answer: "$14.75", accept: ["14.75"],
    hints: [
      "First find how much they raised altogether. Add the two amounts.",
      "Raised: 485.25. The gap to 500 is a subtraction.",
      "Subtract 485.25 from 500.00 - chain the trades through the zeros, then check by adding back.",
    ],
    wrongFeedback:
      "Two steps: raised in all = 286.75 + 198.50 = 485.25; still needed = 500.00 - 485.25 = 14.75.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Maya has $75.00. She buys a backpack for $42.99 and a water bottle for $13.50. (a) How much does she spend in total? (b) How much money does she have left?",
    answer: "(a) $56.49 (b) $18.51", accept: ["$56.49; $18.51", "56.49; 18.51"],
    hints: [
      "Part (a) joins two costs - which operation? Estimate it.",
      "(a) In 42.99 + 13.50: hundredths 9 + 0 = 9; tenths 9 + 5 = 14 - this column regroups; ones 2 + 3 + 1 = 6; tens 4 + 1 = 5.",
      "(b) Subtract (a)'s answer from 75.00, trading through the zeros, then check by adding back.",
    ],
    wrongFeedback:
      "Part (a): 42.99 + 13.50 = 56.49. Part (b): 75.00 - 56.49 = 18.51. Check part (b) by adding: 18.51 + 56.49 = 75.00.",
  },
];
