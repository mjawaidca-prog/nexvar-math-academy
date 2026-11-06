// Lesson G5U02 L3 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U02L3_GOAL =
  "I can estimate a sum or difference by rounding both numbers to a sensible place, judge whether a given answer is reasonable, and choose how precise my estimate needs to be for the job.";

export const G5U02L3_VOCAB = [
  { term: "Estimate", def: "a quick calculation with rounded numbers that predicts about what an exact answer should be." },
  { term: "Reasonable", def: "an answer is reasonable if it lands close to a good estimate; wildly far answers signal an error somewhere." },
  { term: "Round", def: "to replace a number with a nearby number at a chosen place (recap of G5U01 L4 - the estimation engine)." },
  { term: "Exact answer", def: "the precise result of the standard algorithm; the estimate judges it, never replaces it when precision matters." },
];

export const G5U02L3_TEACHING = {
  workedExample:
    "Estimate 48,372 + 21,509. Step 1 (choose the place): the numbers are in the ten-thousands - round to the nearest thousand for a fast, close estimate. Step 2 (round BOTH): 48,372 -> 48,000; 21,509 -> 22,000 (509 is past the halfway 500). Step 3 (compute the estimate): 48,000 + 22,000 = 70,000. Step 4 (compare with exact): the standard algorithm gives 69,881 - 119 away from the estimate. Reasonable. (Notice rounding pushed the estimate slightly HIGH here; an estimate is a neighbourhood, not a verdict - answers within a few hundred of it pass.)",
  selfExplanation: {
    prompt: "We round both numbers before estimating because...",
    choices: [
      "Rounding only one number leaves the other's full size in play, so the 'estimate' is barely simpler and its error is one-sided",
      "It is faster to write two rounded numbers",
      "Rounding both numbers makes the estimate exact enough to report as the answer",
    ],
    answer: "Rounding only one number leaves the other's full size in play, so the 'estimate' is barely simpler and its error is one-sided",
  },
  paired: "Estimate 6.84 + 3.27 by rounding to the nearest whole number -> 10 (7 + 3; exact: 10.11)",
  faded:
    "\"Estimate 512,608 - 198,377 to the nearest hundred thousand: 500,000 - 200,000 = ___\" -> 300,000 (exact: 314,231)",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 48000,
      max: 49000,
      step: 500,
      points: [{ value: 48372, label: "48,372" }, { value: 48500, label: "halfway: 48,500", tone: "attention" }],
      bracket: { from: 48000, to: 49000, label: "neighbours: 48,000 and 49,000" },
      caption:
        "Estimating 48,372 + 21,509 to the nearest thousand: 48,372 sits below its halfway point, so it rounds to 48,000; 21,509 rounds up to 22,000 on the same test. Estimate: 70,000 — and the exact 69,881 lands 119 away, which is reasonable.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 7,
      step: 1,
      points: [{ value: 6.84, label: "6.84", tone: "a" }, { value: 3.27, label: "3.27", tone: "b" }],
      caption:
        "6.84 and 3.27 on one line: 6.84 sits close under 7, and 3.27 sits just past 3. Rounded to whole numbers the estimate is 7 + 3 = 10 (exact: 10.11).",
    } satisfies VisualSpec,
  },
};

export const G5U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 39,284 + 26,517 by rounding both numbers to the nearest thousand. Give the estimate.",
    answer: "66,000", accept: ["66000", "66,000 (39,000 + 27,000)"],
    visual: {
      kind: "numberLine",
      min: 26000,
      max: 27000,
      step: 500,
      points: [{ value: 26517, label: "26,517" }, { value: 26500, label: "halfway: 26,500", tone: "attention" }],
      bracket: { from: 26000, to: 27000, label: "neighbours: 26,000 and 27,000" },
      caption:
        "This line carries the second addend. 26,517 sits just past its halfway point — round it, round 39,284 the same way, and add the pair.",
    },
    hints: [
      "Round each addend to the nearest thousand separately - what happens to the 284 and the 517?",
      "284 rounds down, 517 rounds up (past halfway). Both rounded values end in three zeros.",
      "Add the two rounded numbers and write the total.",
    ],
    wrongFeedback:
      "Round each addend on its own: 39,284 -> 39,000 (284 rounds down) and 26,517 -> 27,000 (517 is past halfway). An estimate adds the ROUNDED numbers: 39,000 + 27,000 = 66,000.",
  },
  {
    n: 2, type: "short",
    question: "Estimate 5.73 + 4.46 by rounding both numbers to the nearest whole number. Give the estimate.",
    answer: "10", accept: ["10 (6 + 4)"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 7,
      step: 1,
      points: [{ value: 5.73, label: "5.73", tone: "a" }, { value: 4.46, label: "4.46", tone: "b" }],
      caption:
        "Both addends on one line. Judge each point against the whole numbers around it — which whole number is each point closer to? Add those two.",
    },
    hints: [
      "Round each decimal to its nearest whole number - look at the tenths digits (7 and 4).",
      "7 tenths rounds up, 4 tenths rounds down.",
      "Add the two whole numbers.",
    ],
    wrongFeedback:
      "Round by the tenths digit: 5.73 rounds UP to 6 (7 tenths), 4.46 rounds DOWN to 4 (4 tenths). The estimate is 6 + 4 = 10 - rounding only one number, or both the same way, breaks it.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 423,715 - 187,264, rounding both numbers to the nearest hundred thousand?",
    choices: ["200,000", "300,000", "400,000", "240,000"], answer: "200,000",
    visual: {
      kind: "numberLine",
      min: 400000,
      max: 500000,
      step: 50000,
      points: [
        { value: 423715, label: "423,715" },
        { value: 450000, label: "halfway: 450,000", tone: "attention" },
      ],
      bracket: { from: 400000, to: 500000, label: "neighbours: 400,000 and 500,000" },
      caption:
        "423,715 between its hundred-thousands neighbours, short of halfway. Round it, round 187,264 to the nearest hundred thousand the same way, subtract the pair, and match the choice.",
    },
    hints: [
      "Round both numbers to the nearest hundred thousand - where do 423,715 and 187,264 land?",
      "400,000 - 200,000. Option D is a trap: it is what a finer rounding (to ten thousands) would give, but the question names hundred thousands.",
      "Subtract the two rounded values and match the option.",
    ],
    wrongFeedback:
      "The stem names the place: hundred thousands. 423,715 -> 400,000 and 187,264 -> 200,000, so the estimate is 200,000. Option D, 240,000, is a finer rounding's answer - closer to exact, but not the rounding you were asked for.",
  },
  {
    n: 4, type: "short",
    question: "A student says 45.6 - 17.85 = 38.25. Use estimation to decide: is this reasonable? Explain.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimating to whole numbers: 46 - 18 = 28. The claimed 38.25 is about 10 too big - no rounding can explain a gap that size. (Exact answer: 27.75.)"],
    hints: [
      "Round both numbers to the nearest whole number and subtract - what neighbourhood should the answer live in?",
      "The neighbourhood is \"about 28.\" Measure the gap between 38.25 and that neighbourhood.",
      "State the verdict with the estimate as your evidence, in the form \"estimate is about ___, claimed ___, gap ___.\"",
    ],
    wrongFeedback:
      "Estimate to whole numbers first: 46 - 18 = 28. The claimed 38.25 sits about 10 away from that neighbourhood - no rounding error is that big. Verdict: not reasonable. (Exact: 27.75.)",
  },
  {
    n: 5, type: "short",
    question: "Two classes collect cans for recycling: Class A collects 1,286 cans and Class B collects 1,194 cans. About how many cans did they collect in total? Estimate by rounding to the nearest hundred.",
    answer: "About 2,500 cans", accept: ["2,500 cans", "About 2,500", "2500 cans", "2,500"],
    visual: {
      kind: "numberLine",
      min: 1200,
      max: 1300,
      step: 50,
      points: [{ value: 1286, label: "1,286 cans" }, { value: 1250, label: "halfway: 1,250", tone: "attention" }],
      bracket: { from: 1200, to: 1300, label: "neighbours: 1,200 and 1,300" },
      caption:
        "Class A's 1,286 cans sit past the halfway point 1,250. Class B's 1,194 rounds up to 1,200 on its own hundred line — add the two rounded counts and answer with 'about.'",
    },
    hints: [
      "Round each class's count to the nearest hundred - check the tens digits (8 and 9) against halfway.",
      "Both counts round UP to the next hundred.",
      "Add the rounded counts and label the answer \"about.\"",
    ],
    wrongFeedback:
      "Round each count to the nearest hundred: both tens digits (8 and 9) are past halfway, so both round UP - 1,300 + 1,200 = 2,500. Rounding one of them down breaks the 'nearest' rule.",
  },
  {
    n: 6, type: "short",
    question: "A student answers 9.075 + 0.86 = 9.21. Estimate to the nearest tenth to judge the answer, and give the exact sum.",
    answer: "Not reasonable; 9.935", accept: ["Estimate: 9.1 + 0.9 = 10.0. The claimed 9.21 is 0.79 away - not reasonable. Exact sum: 9.935.", "9.935"],
    visual: {
      kind: "numberLine",
      min: 9,
      max: 9.2,
      step: 0.1,
      points: [{ value: 9.075, label: "9.075" }],
      bracket: { from: 9, to: 9.1, label: "tenths neighbours: 9.0 and 9.1" },
      caption:
        "9.075 between its tenths neighbours — nearer 9.1 than 9.0. Round both addends to the nearest tenth, judge the claimed 9.21 against that estimate, then run the algorithm for the exact sum.",
    },
    hints: [
      "Round each addend to the nearest tenth first: the hundredths digits are 7 and 6.",
      "Both round up: 9.075 -> 9.1 and 0.86 -> 0.9. Their sum is a round number.",
      "Compare the claim with the estimate, state the verdict, then run the standard algorithm (annex 0.860) for the exact sum.",
    ],
    wrongFeedback:
      "Judge with tenths first: 9.075 -> 9.1 and 0.86 -> 0.9, an estimate of 10.0. The claim 9.21 is 0.79 away - not reasonable. Then annex and add exactly: 9.075 + 0.860 = 9.935.",
  },
  {
    n: 7, type: "short",
    question: "A student answers 581,204 - 254,787 = 326,417. Estimate to the nearest thousand and decide whether the answer is reasonable.",
    answer: "Reasonable", accept: ["Estimate: 581,000 - 255,000 = 326,000. The answer is 417 away from the estimate - well within estimation error, so it is reasonable (it is exactly correct)."],
    visual: {
      kind: "numberLine",
      min: 254000,
      max: 255000,
      step: 500,
      points: [
        { value: 254787, label: "254,787" },
        { value: 254500, label: "halfway: 254,500", tone: "attention" },
      ],
      bracket: { from: 254000, to: 255000, label: "neighbours: 254,000 and 255,000" },
      caption:
        "The subtracted number, 254,787, sits past its halfway point — it rounds UP to 255,000. Round 581,204 down to 581,000, subtract, and measure how far the claimed answer sits from your estimate.",
    },
    hints: [
      "Round both numbers to the nearest thousand: watch the 787 - it rounds the second number UP.",
      "Subtract the rounded pair.",
      "Measure the distance between the estimate and the claimed answer and judge it against the rounding size (thousands).",
    ],
    wrongFeedback:
      "Estimate to thousands: 581,000 - 255,000 = 326,000. The claimed answer is 417 away - well inside the error that rounding to thousands allows. Verdict: reasonable. (It is exactly right.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya estimates 728,450 - 31,220. She rounds 728,450 to 700,000 but keeps 31,220 exact, and writes: \"About 697,230 - so basically the exact answer.\" Find Priya's mistake and give a proper estimate.",
    answer: "About 700,000", accept: ["Priya mixed a rounded number with an exact one and then reported the result to the nearest ten - that is false precision, not an estimate. An estimate rounds BOTH numbers first: to the nearest ten thousand, 730,000 - 30,000 = 700,000, reported as \"about 700,000.\""],
    hints: [
      "What makes a number an \"estimate\" - how many of the inputs were rounded in Priya's work?",
      "Her answer's last digits (...7,230) pretend to a precision her rounding threw away. Round 31,220 the same way she rounded the first number.",
      "Subtract the matched rounded pair and state the result with \"about.\"",
    ],
    wrongFeedback:
      "An estimate rounds BOTH numbers to the same place before computing. One rounded + one exact gives a lopsided result with fake precision - 697,230 claims knowledge to the nearest ten that rounding to hundred-thousands threw away.",
  },
  {
    n: 9, type: "short",
    question: "City A has 487,320 people and City B has 296,480 people. About how many more people live in City A? Estimate by rounding to the nearest ten thousand.",
    answer: "About 190,000 more people", accept: ["About 190,000", "190,000", "190000"],
    visual: {
      kind: "numberLine",
      min: 480000,
      max: 490000,
      step: 10000,
      points: [
        { value: 487320, label: "487,320" },
        { value: 485000, label: "halfway: 485,000", tone: "attention" },
      ],
      bracket: { from: 480000, to: 490000, label: "neighbours: 480,000 and 490,000" },
      caption:
        "City A's 487,320 between its ten-thousands neighbours, past halfway. City B's 296,480 rounds up to 300,000 the same way — subtract the rounded pair and answer with 'about.'",
    },
    hints: [
      "\"How many more\" means subtract. Round both populations to the nearest ten thousand - check the thousands digits (7 and 6).",
      "Both round up: 487,320 -> 490,000 and 296,480 -> 300,000.",
      "Subtract the rounded values and answer with \"about.\"",
    ],
    wrongFeedback:
      "Round to ten-thousands: both thousands digits (7 and 6) round up: 490,000 - 300,000 = 190,000. 'How many more' subtracts the ROUNDED populations - adding them, or using the exact counts, answers a different question.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A student answers 12.485 + 7.6 = 20.85. (a) Show that a whole-number estimate does NOT expose the error. (b) Estimate to the nearest tenth to judge the answer. (c) Give the exact sum.",
    answer: "20.085", accept: ["(a) Whole-number estimate: 12 + 8 = 20 - the claimed 20.85 sits within a unit of it, so this coarse estimate cannot rule the answer out. (b) Nearest-tenth estimate: 12.5 + 7.6 = 20.1 - now 20.85 is 0.75 away, far beyond tenth-rounding error, so the answer is NOT reasonable. (c) Exact: 12.485 + 7.600 = 20.085."],
    hints: [
      "Do part (a) honestly: round to whole numbers and measure the gap - is it small enough to forgive?",
      "For (b), round to one place finer: tenths. Both addends have known tenths (12.485 -> 12.5; 7.6 stays 7.6).",
      "For (c), annex 7.6 to thousandths and run the standard algorithm; your result must sit close to your (b) estimate, not to the claim.",
    ],
    wrongFeedback:
      "Judge the claim with the finer estimate first: to the nearest tenth, 12.5 + 7.6 = 20.1, and 20.85 sits far outside tenth-rounding error. Then annex and add exactly: 12.485 + 7.600 = 20.085.",
  },
];
