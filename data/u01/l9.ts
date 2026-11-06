// Lesson U01 L9 — transcribed from curriculum/content/U01-L9-problem-solving-clinic.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L9_GOAL =
  "I can solve multi-step add/subtract problems in money, metric, and temperature contexts by estimating first, choosing the operations in order, computing with the standard algorithm - and checking that my answer is reasonable.";

export const U01L9_VOCAB = [
  { term: "Estimate", def: "a quick rounded calculation done BEFORE the exact one, to predict the answer's size: 4,982 + 3,017 is about 5,000 + 3,000 = 8,000." },
  { term: "Reasonable", def: "an answer is reasonable if it lands near the estimate and fits the story (change cannot exceed what you paid)." },
  { term: "Multi-step problem", def: "a problem needing two or more operations in a sensible order, where the answer to step 1 feeds step 2." },
];

export const U01L9_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "A jacket costs $48.95 and boots cost $76.50. You have $130. Is that enough, and what change would you get? Step 1: ESTIMATE: 48.95 is about 49 and 76.50 is about 77; 49 + 77 = 126. Under $130 - yes, enough, with only a few dollars to spare. Step 2: EXACT total: align decimal points: 48.95 + 76.50 = $125.45. Step 3: Change is step 2: 130.00 - 125.45 = $4.55. Step 4: CHECK against the estimate: spare money is about 130 - 126 = 4, and the exact change is 4.55 - close, so reasonable. (If the exact change had come out as $45.50, the estimate would have caught the decimal slip.) Model both ways: the story number line 0 - 125.45 - 130 showing the small gap that is the change.",
  selfExplanation: {
    prompt: "Why estimate BEFORE computing exactly?",
    choices: [
      "The estimate gives a target size, so a regrouping or decimal slip that changes the size gets caught",
      "Estimating is only for students who can't do the exact calculation",
      "If the exact answer disagrees with the estimate, the estimate must be wrong",
    ],
    answer: "The estimate gives a target size, so a regrouping or decimal slip that changes the size gets caught",
  },
  paired: "A bike costs $189.99 and a helmet $42.50. You pay with $250. Estimate, then find the exact change: estimate about 190 + 43 = 233, change about $17. Exact: total 232.49, change 250.00 - 232.49 = $17.51 - close to the estimate.",
  faded: "\"Groceries: $23.80 + $17.45. Estimate about 24 + 17 = 41. Exact total = ___. Paid with $50, the change should be about ___ and exactly ___.\" -> $41.25; about $9; $8.75",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 130, step: 10,
      points: [{ value: 125.45, label: "spent: $125.45" }, { value: 130, label: "$130" }],
      bracket: { from: 125.45, to: 130, label: "change: $4.55" },
      caption: "The small gap between $125.45 and $130 is the change: $4.55 — close to the estimate of about $4.",
    },
    paired: {
      kind: "numberLine", min: 0, max: 250, step: 25,
      points: [{ value: 232.49, label: "spent: $232.49" }, { value: 250, label: "$250" }],
      bracket: { from: 232.49, to: 250, label: "change: $17.51" },
      caption: "Exact change $17.51 — close to the estimate of about $17.",
    },
  },
};

export const U01L9_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 4,982 + 3,017 by rounding to the nearest thousand, then give the exact sum.",
    answer: "Estimate 8,000; exact 7,999", accept: ["7,999", "8,000; 7,999", "Estimate: 8,000, exact: 7,999"],
    hints: [
      "Round each addend to the nearest thousand first - what do you get?",
      "5,000 + 3,000 = 8,000 is the target. Now the columns: ones 2 + 7 = 9, tens 8 + 1 = 9, hundreds 9 + 0 = 9, thousands 4 + 3 = 7.",
      "Exact sum 7,999 - one less than the estimate, which is reasonable.",
    ],
    wrongFeedback:
      "Reporting 8,000 as the exact sum confuses the rounded target with the column total. The estimate is 5,000 + 3,000 = 8,000, but the exact columns give ones 2 + 7 = 9, tens 8 + 1 = 9, hundreds 9 + 0 = 9, thousands 4 + 3 = 7, so the answer is estimate 8,000; exact 7,999.",
  },
  {
    n: 2, type: "short",
    question: "Sara had $85.00. She spent $23.75 on a book and $31.50 on a game. How much money does she have left?",
    answer: "$29.75", accept: ["29.75"],
    hints: [
      "Plan the steps: first total the spending, then subtract from 85. What is step 1?",
      "Spending: 23.75 + 31.50 = 55.25. Now step 2 with decimal points aligned: 85.00 - 55.25.",
      "85.00 - 55.25 = 29.75, so Sara has $29.75 left.",
    ],
    wrongFeedback:
      "Subtracting only one purchase leaves the other spending still in the balance. Total the spending first: 23.75 + 31.50 = 55.25, then subtract from the starting amount: 85.00 - 55.25 = 29.75, so Sara has $29.75 left.",
    visual: {
      kind: "numberLine", min: 0, max: 90, step: 10,
      points: [{ value: 55.25, label: "spent: $55.25" }, { value: 85, label: "$85.00" }],
      bracket: { from: 55.25, to: 85, label: "left: ?" },
      caption: "Step 1 totals the spending: $23.75 + $31.50 = $55.25. Step 2 is the gap from the spending point up to Sara's $85.00 — that gap is the money left.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 6,048 - 2,912?",
    choices: ["9,000", "3,000", "4,000", "2,000"], answer: "3,000",
    hints: [
      "Round both numbers to the nearest thousand before judging the choices.",
      "6,048 is about 6,000 and 2,912 is about 3,000; a subtraction of those gives about 3,000.",
      "3,000. (9,000 added instead of subtracting; the exact difference is 3,136, confirming 3,000.)",
    ],
    wrongFeedback:
      "The 9,000 choice adds the rounded numbers instead of subtracting them. Round first: 6,048 is about 6,000 and 2,912 is about 3,000, and 6,000 - 3,000 = 3,000, so the best estimate is 3,000.",
  },
  {
    n: 4, type: "short",
    question: "A temperature story: start at -4°C, rise 9 degrees, then fall 3 degrees. What is the final temperature?",
    answer: "2°C", accept: ["2"],
    hints: [
      "Do the moves in story order - what is the temperature after the rise alone?",
      "On the line: -4 + 9 lands at 5; now apply the fall of 3.",
      "5 - 3 = 2, so the final temperature is 2°C.",
    ],
    wrongFeedback:
      "Treating the fall of 3 as another rise pushes the temperature to 8 instead of back down. Follow the story in order on the line: -4 + 9 lands at 5, then fall 3 to 2, so the final temperature is 2°C.",
    visual: {
      kind: "numberLine", min: -5, max: 6, start: -4,
      jumps: [{ from: -4, to: 5, label: "+ 9" }, { from: 5, to: 2, label: "− 3" }],
      caption: "−4, rise 9 to 5, fall 3: the final temperature is 2°C.",
    },
  },
  {
    n: 5, type: "short",
    question: "A rope is 25.5 m long. A piece 6.75 m long and another piece 4.8 m long are cut off. How much rope remains?",
    answer: "13.95 m", accept: ["13.95"],
    hints: [
      "Plan: total the cut pieces first, or subtract one at a time - both work. What is the total cut?",
      "Cut: 6.75 + 4.80 = 11.55 m. Now subtract from 25.50 (write 25.5 as 25.50, align points).",
      "25.50 - 11.55 = 13.95 m remains.",
    ],
    wrongFeedback:
      "Stopping after one cut leaves the second piece still counted in the rope. Total the cuts first with points aligned: 6.75 + 4.80 = 11.55 m, then subtract from the full length: 25.50 - 11.55 = 13.95, so 13.95 m remains.",
    visual: {
      kind: "numberLine", min: 0, max: 26, step: 2,
      points: [{ value: 11.55, label: "cut off: 11.55 m" }, { value: 25.5, label: "rope: 25.5 m" }],
      bracket: { from: 11.55, to: 25.5, label: "remains: ?" },
      caption: "The two cuts total 6.75 + 4.80 = 11.55 m. The rope that remains is the gap from the cut point up to the full 25.5 m.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A bank balance is -$18. A deposit of $50 is made, then a withdrawal of $20. What is the final balance?",
    choices: ["$12", "-$12", "$52", "$88"], answer: "$12",
    hints: [
      "Work in order. After the deposit alone, is the balance still negative? By how much is it positive?",
      "-18 + 50: the deposit cancels the $18 owing and adds 32 more, giving +32. Then the withdrawal: 32 - 20.",
      "Final balance $12. (Keeping the wrong sign after step 1 gives -$12; adding everything gives $88.)",
    ],
    wrongFeedback:
      "The -$12 choice keeps the negative sign after the deposit, but $50 is more than the $18 owing. Work in order: -18 + 50 = 32, because the deposit cancels the 18 owing and adds 32 more, then 32 - 20 = 12, so the final balance is $12.",
  },
  {
    n: 7, type: "short",
    question: "12,406 - 5,978 + 1,250 = ___ (work left to right)",
    answer: "7,678",
    hints: [
      "Left to right: the subtraction comes first. Estimate it: about 12,000 - 6,000 = 6,000.",
      "12,406 - 5,978 = 6,428 (regroup carefully; check by adding: 6,428 + 5,978 = 12,406).",
      "Now add: 6,428 + 1,250 = 7,678 - near the two-step estimate, reasonable.",
    ],
    wrongFeedback:
      "Grouping 5,978 + 1,250 first changes the problem - this expression runs left to right, subtraction before the final addition. First 12,406 - 5,978 = 6,428, then 6,428 + 1,250 = 7,678, so 12,406 - 5,978 + 1,250 = 7,678.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, sign error",
    question:
      "Kai computes: \"-3 - 5 = 2, because two negatives make a positive.\" Find Kai's mistake and write the correct answer.",
    answer: "-8", accept: ["-3 + (-5) = -8"],
    hints: [
      "\"Two negatives make a positive\" - test it on the number line: start at -3 and subtract 5 (move 5 in the negative direction). Where do you land?",
      "Rewrite first, like L6 taught: what sum matches -3 - 5?",
      "-3 + (-5): same signs, distances add, sign stays negative: -8.",
    ],
    wrongFeedback:
      "That slogan is not a rule for subtracting. The only safe move is the rewrite: a - b = a + (-b). -3 - 5 becomes -3 + (-5), and same-sign sums move further negative: -8.",
  },
  {
    n: 9, type: "short",
    question: "Concert tickets sold: 487 on Monday, 519 on Tuesday, 496 on Wednesday. Estimate the total (round to the nearest hundred), then find the exact total.",
    answer: "Estimate 1,500; exact 1,502", accept: ["1,502", "1,500; 1,502", "Estimate: 1,500, exact: 1,502"],
    hints: [
      "Rounded to hundreds: 487 is about 500, 519 is about 500, 496 is about 500. Estimate: 1,500.",
      "Exact, in columns: 487 + 519 = 1,006; then 1,006 + 496.",
      "1,006 + 496 = 1,502 - two more than the estimate, very reasonable.",
    ],
    wrongFeedback:
      "Reporting 1,500 as the exact total confuses the rounded target with the column sum. The estimate is 500 + 500 + 500 = 1,500, but the exact sum is 487 + 519 = 1,006 and then 1,006 + 496 = 1,502, so the answer is estimate 1,500; exact 1,502.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis, regrouping",
    question: "For 7,203 - 4,567, Ben's written answer is 3,364. Find Ben's method mistake and write the correct difference.",
    answer: "2,636",
    hints: [
      "Size check: 7,203 - 4,567 must be LESS than 7,203 - 4,000 = 3,203. Ben's 3,364 is already too big - what went wrong?",
      "Look at Ben's ones column: he did 7 - 3 because 3 - 7 \"won't go.\" What is the legal move when a column won't go?",
      "Regroup with the chain through the zero: ones 13 - 7 = 6; tens 9 - 6 = 3; hundreds 11 - 5 = 6 (after trading from the thousands); thousands 6 - 4 = 2: 2,636. Check: 2,636 + 4,567 = 7,203.",
    ],
    wrongFeedback:
      "When a column won't go, digits do not swap - you regroup from the left. Swapping manufactures value and the estimate exposes it: your answer was larger than the whole starting amount allows.",
  },
];
