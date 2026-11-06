// Lesson U03 L1 - transcribed from curriculum/content/U03-L1-multiplying-natural-numbers.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L1_GOAL =
  "I can multiply a 3-digit number by a 1-digit or 2-digit number using partial products and the standard algorithm - and I estimate first, so I can tell whether my product is reasonable.";

export const U03L1_VOCAB = [
  { term: "Factor", def: "a number being multiplied. In 247 x 3, the factors are 247 and 3." },
  { term: "Product", def: "the answer to a multiplication. In 247 x 3 = 741, the product is 741." },
  { term: "Partial product", def: "the product of one place-value part. 200 x 3 = 600 is a partial product of 247 x 3." },
  { term: "Estimate", def: "a close, friendly-number calculation done first to predict the size of the answer." },
];

export const U03L1_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "A bike costs $247. How much do 3 bikes cost? Estimate first: 247 sits just below 250 on the number line, and 250 x 3 = 750, so the product should be a little below 750. Step 1: Ones. 7 x 3 = 21. Write 1 one, regroup 2 tens onto the place-value chart. Step 2: Tens. 4 tens x 3 = 12 tens, plus the 2 regrouped tens = 14 tens. Write 4 tens, regroup 1 hundred. Step 3: Hundreds. 2 hundreds x 3 = 6 hundreds, plus the 1 regrouped hundred = 7 hundreds. So 247 x 3 = 741 - just below the estimate of 750, so it is reasonable. Model: the place-value chart showing 200 x 3 = 600, 40 x 3 = 120, 7 x 3 = 21 adding to 741, beside the estimation number line with the product landing just under 750.",
  selfExplanation: {
    prompt: "In Step 2, why did we add 2 extra tens before writing the answer?",
    choices: [
      "Because the tens column always borrows 2 from the ones column",
      "They were regrouped from 7 x 3 = 21 in the ones step",
      "Tens always get 2 added",
    ],
    answer: "They were regrouped from 7 x 3 = 21 in the ones step",
  },
  paired: "A tablet costs $348. How much do 2 tablets cost? -> 348 x 2 = 696",
  faded:
    "\"156 x 4: 100 x 4 = 400, 50 x 4 = 200, 6 x 4 = 24, so 156 x 4 = 400 + 200 + ___ = ___\" -> 24; 624",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 800, step: 100,
      points: [
        { value: 247, label: "247" },
        { value: 250, label: "250", tone: "attention" },
        { value: 741, label: "741", tone: "result" },
        { value: 750, label: "750 = 250 × 3", labelSide: "below" },
      ],
      caption: "Estimate first: 247 sits just below 250, so 247 × 3 must sit just below 250 × 3 = 750. The exact product, 741, lands just under the estimate — reasonable.",
    },
    paired: {
      kind: "placeValue", variant: "algorithm",
      algorithm: { op: "mul", top: "348", bottom: "2", carriesAbove: { 1: 1 }, result: "696" },
      caption: "Ones: 8 × 2 = 16 — write 6, regroup 1 ten. Tens: 4 × 2 + 1 = 9. Hundreds: 3 × 2 = 6. So 348 × 2 = 696.",
    },
  },
};

export const U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply: 324 x 3.",
    answer: "972",
    hints: [
      "Which place do you start with, and what is 4 x 3?",
      "Use the chart: 300 x 3 = 900, 20 x 3 = 60, 4 x 3 = 12. Add the partial products.",
      "324 x 3 = 972.",
    ],
    wrongFeedback:
      "Work place by place and add the partial products: 300 x 3 = 900, 20 x 3 = 60, 4 x 3 = 12 — 900 + 60 + 12 = 972.",
  },
  {
    n: 2, type: "short",
    question: "Multiply: 267 x 3.",
    answer: "801",
    hints: [
      "7 x 3 = 21 - what do you write, and what do you regroup?",
      "On the chart: 7 x 3 = 21 (write 1, regroup 2 tens); 6 tens x 3 = 18 tens + 2 = 20 tens (write 0, regroup 2 hundreds); 2 hundreds x 3 = 6 hundreds + 2 = 8 hundreds.",
      "267 x 3 = 801.",
    ],
    wrongFeedback:
      "You multiplied each digit on its own and dropped what should have been regrouped. 7 x 3 = 21 - the 2 tens belong in the tens step. Work one place at a time on the chart, and carry each regrouped amount into the next place.",
  },
  {
    n: 3, type: "short",
    question: "Multiply: 217 x 23.",
    answer: "4,991", accept: ["4991"],
    hints: [
      "How many partial-product rows will there be, and why?",
      "Row 1: 217 x 3 = 651. Row 2 is 217 x 20 = 4,340 - check its place on the chart.",
      "651 + 4,340 = 4,991.",
    ],
    wrongFeedback:
      "Two rows, because 23 is 20 + 3: 217 x 3 = 651 and 217 x 20 = 4,340. Add the rows: 651 + 4,340 = 4,991. A second row that forgets the 0 in 20 is the usual slip.",
  },
  {
    n: 4, type: "short",
    question: "Multiply: 189 x 12.",
    answer: "2,268", accept: ["2268"],
    hints: [
      "Estimate first: 189 is close to which benchmark, and 12 is close to what?",
      "189 x 2 = 378 and 189 x 10 = 1,890. Is their sum close to your estimate of about 200 x 10 = 2,000?",
      "378 + 1,890 = 2,268.",
    ],
    wrongFeedback:
      "Split 12 into 2 + 10: 189 x 2 = 378 and 189 x 10 = 1,890. Their sum, 2,268, sits near the estimate of about 2,000, as it should.",
  },
  {
    n: 5, type: "mc",
    question: "245 x 6 is:",
    choices: ["1,260", "1,470", "1,440", "12,470"], answer: "1,470",
    hints: [
      "Estimate first: 245 is close to 250, and 250 x 6 = 1,500. Which options are nowhere near 1,500?",
      "Use the chart: 5 x 6 = 30 (write 0, regroup 3 tens); 4 tens x 6 = 24 tens + 3 = 27 tens (write 7, regroup 2 hundreds); 2 hundreds x 6 = 12 hundreds + 2 = 14 hundreds.",
      "245 x 6 = 1,470.",
    ],
    wrongFeedback:
      "Estimate first: 245 is close to 250, and 250 x 6 = 1,500 — so 12,470 is impossible and 1,260 too small. On the chart, regrouping through the tens gives 245 x 6 = 1,470.",
  },
  {
    n: 6, type: "mc",
    question: "132 x 14 is:",
    choices: ["528", "1,848", "1,320", "1,452"], answer: "1,848",
    hints: [
      "14 is 10 + 4. How many partial products must there be?",
      "On the chart: 132 x 4 = 528 is only the first row. The second row is 132 x 10 = 1,320. An answer that is only one row is not finished.",
      "528 + 1,320 = 1,848.",
    ],
    wrongFeedback:
      "528 is only 132 x 4 - one row of the multiplication. 14 means 10 + 4, so there is a second row, 132 x 10, still to add.",
  },
  {
    n: 7, type: "short",
    question: "A school buys 48 tablets at $125 each. What is the total cost?",
    answer: "$6,000", accept: ["6000", "6,000", "$6000"],
    hints: [
      "What multiplication finds the total, and what is your estimate?",
      "Estimate on the line: 125 x 50 = 6,250, so the answer is a little less. Partial products: 125 x 40 = 5,000 and 125 x 8 = 1,000.",
      "125 x 48 = $6,000.",
    ],
    wrongFeedback:
      "Multiply in parts: 125 x 40 = 5,000 and 125 x 8 = 1,000. Total: $6,000 — just under the 125 x 50 = 6,250 estimate.",
    visual: {
      kind: "numberLine", min: 0, max: 7000, step: 1000,
      points: [{ value: 6250, label: "estimate: $6,250", tone: "attention" }],
      caption: "The estimate point: 125 × 50 = $6,250. Because 48 is a little less than 50, the true total cost sits a little below this point.",
    },
  },
  {
    n: 8, type: "short",
    question: "A delivery van drives 187 km every day. How far does it drive in 15 days?",
    answer: "2,805 km", accept: ["2805", "2,805", "2805 km"],
    hints: [
      "What are the two factors, and what benchmark estimate do you get?",
      "Estimate: 190 x 15 is a little under 3,000. Partial products: 187 x 10 = 1,870 and 187 x 5 = 935.",
      "1,870 + 935 = 2,805 km.",
    ],
    wrongFeedback:
      "Two partial products carry it: 187 x 10 = 1,870 and 187 x 5 = 935. Add them: 1,870 + 935 = 2,805 km.",
    visual: {
      kind: "numberLine", min: 0, max: 3500, step: 500,
      points: [{ value: 3000, label: "estimate: a little under 3,000 km", tone: "attention" }],
      caption: "The estimate: 190 × 15 lands a little under 3,000. The van's 15-day distance must land just below this point — a landing far from it cannot be right.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo multiplies 214 x 24. He writes 214 x 4 = 856 and 214 x 2 = 428, then adds: 856 + 428 = 1,284. Find Leo's mistake and write the correct product.",
    answer: "5,136", accept: ["5136", "Leo multiplied by 2 instead of 20; 856 + 4,280 = 5,136"],
    hints: [
      "In 24, what is the value of the digit 2?",
      "Check Leo's answer against an estimate on the number line: 214 x 24 is close to 200 x 25 = 5,000, so 1,284 cannot be right. Look at where his second row sits on the place-value chart.",
      "214 x 20 = 4,280; 856 + 4,280 = 5,136.",
    ],
    wrongFeedback:
      "Your second row multiplied by 2, but the 2 in 24 is worth 20. That whole row is 10 times bigger, so it starts in the tens place. Check with your estimate: 200 x 25 is about 5,000, not about 1,300.",
    visual: {
      kind: "numberLine", min: 0, max: 6000, step: 1000,
      points: [
        { value: 1284, label: "Leo: 1,284", tone: "b" },
        { value: 5000, label: "estimate: about 5,000", tone: "attention" },
      ],
      caption: "Leo's product, 1,284, lands nowhere near the estimate point for 214 × 24 — about 200 × 25 = 5,000. An answer this far from its estimate has a place-value slip in it.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - estimation",
    question:
      "Use benchmarks to estimate 493 x 22, and say whether the exact product will be a little above or a little below your estimate.",
    answer: "About 10,000", accept: ["about 10000", "About 10,000 - a little above", "About 10,000; a little above", "10,000; a little above"],
    hints: [
      "On the number line, 493 is very close to which benchmark hundred, and 22 is close to which benchmark ten?",
      "493 -> 500 and 22 -> 20. One factor was rounded up and the other down, so the exact product should land near the estimate - check with 500 x 20.",
      "Estimate: 500 x 20 = 10,000. (Exact: 493 x 22 = 10,846, a little above.)",
    ],
    wrongFeedback:
      "10,000 is your estimate - a prediction, not the product. Estimates tell you whether an answer is reasonable. The exact product, 10,846, is a little above the estimate.",
  },
];
