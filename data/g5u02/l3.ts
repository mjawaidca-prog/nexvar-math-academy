// Lesson G5U02 L3 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Rounding only one number leaves the other's full size in play, so the 'estimate' is barely simpler and its error is one-sided",
  },
  paired: "Estimate 6.84 + 3.27 by rounding to the nearest whole number -> 10 (7 + 3; exact: 10.11)",
  faded:
    "\"Estimate 512,608 - 198,377 to the nearest hundred thousand: 500,000 - 200,000 = ___\" -> 300,000 (exact: 314,231)",
};

export const G5U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 48,372 + 21,509 by rounding both numbers to the nearest thousand. Give the estimate.",
    answer: "70,000", accept: ["70000", "70,000 (48,000 + 22,000)"],
    hints: [
      "Round each addend to the nearest thousand separately - what happens to the 372 and the 509?",
      "372 rounds down, 509 rounds up (past halfway). Both rounded values end in three zeros.",
      "Add the two rounded numbers and write the total.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Estimate 6.84 + 3.27 by rounding both numbers to the nearest whole number. Give the estimate.",
    answer: "10", accept: ["10 (7 + 3)"],
    hints: [
      "Round each decimal to its nearest whole number - look at the tenths digits (8 and 2).",
      "8 tenths rounds up, 2 tenths rounds down.",
      "Add the two whole numbers.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 512,608 - 198,377?",
    choices: ["300,000", "500,000", "700,000", "310,000"], answer: "300,000",
    hints: [
      "Round both numbers to the nearest hundred thousand - where do 512,608 and 198,377 land?",
      "500,000 - 200,000. Option D is a trap: it looks close to the exact answer, but it is not what the rounding produces - an estimate you can't compute quickly isn't an estimate.",
      "Subtract the two rounded values and match the option.",
    ],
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
  },
  {
    n: 5, type: "short",
    question: "Two classes collect cans for recycling: Class A collects 1,286 cans and Class B collects 1,194 cans. About how many cans did they collect in total? Estimate by rounding to the nearest hundred.",
    answer: "About 2,500 cans", accept: ["2,500 cans", "About 2,500", "2500 cans", "2,500"],
    hints: [
      "Round each class's count to the nearest hundred - check the tens digits (8 and 9) against halfway.",
      "Both counts round UP to the next hundred.",
      "Add the rounded counts and label the answer \"about.\"",
    ],
  },
  {
    n: 6, type: "short",
    question: "A student answers 9.075 + 0.86 = 9.21. Estimate to the nearest tenth to judge the answer, and give the exact sum.",
    answer: "Not reasonable; 9.935", accept: ["Estimate: 9.1 + 0.9 = 10.0. The claimed 9.21 is 0.79 away - not reasonable. Exact sum: 9.935.", "9.935"],
    hints: [
      "Round each addend to the nearest tenth first: the hundredths digits are 7 and 6.",
      "Both round up: 9.075 -> 9.1 and 0.86 -> 0.9. Their sum is a round number.",
      "Compare the claim with the estimate, state the verdict, then run the standard algorithm (annex 0.860) for the exact sum.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A student answers 581,204 - 254,787 = 326,417. Estimate to the nearest thousand and decide whether the answer is reasonable.",
    answer: "Reasonable", accept: ["Estimate: 581,000 - 255,000 = 326,000. The answer is 417 away from the estimate - well within estimation error, so it is reasonable (it is exactly correct)."],
    hints: [
      "Round both numbers to the nearest thousand: watch the 787 - it rounds the second number UP.",
      "Subtract the rounded pair.",
      "Measure the distance between the estimate and the claimed answer and judge it against the rounding size (thousands).",
    ],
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
    hints: [
      "\"How many more\" means subtract. Round both populations to the nearest ten thousand - check the thousands digits (7 and 6).",
      "Both round up: 487,320 -> 490,000 and 296,480 -> 300,000.",
      "Subtract the rounded values and answer with \"about.\"",
    ],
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
  },
];
