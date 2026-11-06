// Lesson G4U02 L3 - transcribed from curriculum/content/G4U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U02L3_GOAL =
  "I can estimate a sum or difference by rounding the numbers first, and use my estimate to judge whether a calculated answer is reasonable - before I trust it.";

export const G4U02L3_VOCAB = [
  { term: "Estimate", def: "a quick rough answer found with rounded numbers. An estimate is close, not exact." },
  { term: "Reasonable", def: "an answer is reasonable if it sits close to the estimate and makes sense in the problem." },
  { term: "Round first", def: "the estimation method: round each number to a chosen place, then add or subtract the rounded numbers." },
];

export const G4U02L3_TEACHING = {
  workedExample:
    "Estimate 4,812 + 3,095. Round each number to the nearest hundred: 4,812 -> 4,800 and 3,095 -> 3,100. Add the rounded numbers: 4,800 + 3,100 = about 7,900. (Exact answer, for comparison: 7,907. The estimate missed by only 7.) Say it plainly: rounding to a FINER place (hundreds instead of thousands) gives a closer estimate. Both are useful - the job of an estimate is to be quick and close, not exact.",
  selfExplanation: {
    prompt: "An estimate is allowed to be a little wrong because...",
    choices: [
      "Its job is to predict the size of the answer and catch big mistakes, not to replace the exact calculation",
      "Estimating means you do not have to calculate at all",
    ],
    answer: "Its job is to predict the size of the answer and catch big mistakes, not to replace the exact calculation",
  },
  paired: "Estimate 689 + 2,914 by rounding to the nearest hundred -> 700 + 2,900 = about 3,600 (exact 3,603)",
  faded:
    "\"Estimate 5,236 - 1,842 by rounding to the nearest thousand: 5,236 -> ___, 1,842 -> ___, so the difference is about ___.\" -> 5,000; 2,000; 3,000",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 7000,
      max: 8500,
      step: 500,
      points: [
        { value: 7900, label: "estimate: about 7,900" },
        { value: 7907, label: "exact: 7,907", tone: "result" },
      ],
      caption:
        "The estimate lands at about 7,900 and the exact answer, 7,907, lands almost on top of it — the estimate missed by only 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 3000,
      max: 4200,
      step: 100,
      points: [
        { value: 3600, label: "estimate: about 3,600" },
        { value: 3603, label: "exact: 3,603", tone: "result" },
      ],
      caption:
        "700 + 2,900 estimates 3,600; the exact sum is 3,603. An estimate this close is doing its job.",
    } satisfies VisualSpec,
  },
};

export const G4U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 687 + 295 by rounding each number to the nearest hundred.",
    answer: "About 1,000", accept: ["1,000", "about 1000 (700 + 300)", "700 + 300 = 1,000"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1200,
      step: 100,
      points: [{ value: 1000, label: "estimate: 700 + 300 = about 1,000", tone: "result" }],
      caption:
        "Round each addend first — 687 to 700 and 295 to 300 — then add the round numbers: the estimate lands at about 1,000.",
    },
    hints: [
      "Round 687 to the nearest hundred. Round 295 to the nearest hundred.",
      "Both round UP: 687 is past its halfway point (650), and 295 is past its halfway point (250).",
      "Add the two rounded numbers.",
    ],
    wrongFeedback:
      "687 rounds to 700 and 295 rounds to 300 - add the ROUNDED numbers. If you got 982, that is the exact sum, not an estimate.",
  },
  {
    n: 2, type: "short",
    question: "Estimate 5.84 + 3.27 by rounding each number to the nearest whole number.",
    answer: "About 9", accept: ["9", "about 9 (6 + 3)"],
    hints: [
      "Which whole number is nearest to 5.84? To 3.27?",
      "Use the tenths digit to decide each rounding.",
      "Add the two whole numbers.",
    ],
    wrongFeedback:
      "5.84 -> 6 and 3.27 -> 3. The exact sum is 9.11, so an estimate of 9 is close, as it should be.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 4,096 - 1,883?",
    choices: ["2,000", "2,200", "3,000", "6,000"], answer: "2,200",
    hints: [
      "Round both numbers to the nearest hundred.",
      "4,096 -> 4,100; 1,883 -> 1,900. Subtract.",
      "Your estimate should land within about 50 of the exact difference 2,213.",
    ],
    wrongFeedback:
      "Round to hundreds: 4,100 - 1,900 = 2,200 (the exact difference is 2,213). A comes from rounding to thousands first - usable, but coarser; B is closer. D is what you get by adding instead of subtracting.",
  },
  {
    n: 4, type: "short",
    question: "Estimate 72.6 - 28.4 by rounding each number to the nearest whole number.",
    answer: "About 45", accept: ["45", "about 45 (73 - 28)"],
    hints: [
      "Round 72.6 and 28.4 to whole numbers - use each tenths digit.",
      "72.6 rounds up; 28.4 rounds down.",
      "Subtract the two rounded whole numbers.",
    ],
    wrongFeedback:
      "72.6 -> 73 (tenths digit 6 rounds up). For 28.4, the tenths digit is 4, so it rounds DOWN to 28, giving 73 - 28 = 45. The exact difference is 44.2, so 45 is a close estimate. (Answers of 44, from rounding 28.4 up first, show a rounding slip - the estimate idea is right, the rounding of 28.4 is not.)",
  },
  {
    n: 5, type: "short",
    question: "A store's till shows that 2,547 people visited in March and 3,618 in April. The manager writes \"about 5,165 visitors in all.\" Use an estimate to decide if the manager's number is reasonable, and give the exact total.",
    answer: "Not reasonable - exact total: 6,165", accept: ["Not reasonable. Estimate: 2,500 + 3,600 is about 6,100. Exact total: 6,165.", "Not reasonable; 6,165"],
    visual: {
      kind: "numberLine",
      min: 5000,
      max: 6500,
      step: 500,
      points: [
        { value: 5165, label: "manager: 5,165", tone: "b" },
        { value: 6100, label: "estimate: about 6,100" },
        { value: 6165, label: "exact: 6,165", tone: "result" },
      ],
      caption:
        "The estimate (2,500 + 3,600) and the exact total, 6,165, land together near 6,100 — the manager's 5,165 lands a thousand away. Not reasonable.",
    },
    hints: [
      "Round both visitor counts to the nearest hundred and add.",
      "Compare your estimate with 5,165: how far apart are they?",
      "Now compute the exact sum with the standard algorithm and compare all three numbers.",
    ],
    wrongFeedback:
      "The manager's number is about 1,000 too small - a thousands slip. Estimating first exposes it immediately.",
  },
  {
    n: 6, type: "short",
    question: "Estimate 916 - 487 by rounding each number to the nearest hundred.",
    answer: "About 400", accept: ["400", "about 400 (900 - 500)"],
    hints: [
      "Round 916 to the nearest hundred; round 487 to the nearest hundred.",
      "The second rounding goes UP to the next hundred.",
      "Subtract the rounded numbers.",
    ],
    wrongFeedback:
      "916 -> 900 (tens digit 1 rounds down) and 487 -> 500 (tens digit 8 rounds up). Exact difference: 429, so 400 is a fair estimate.",
  },
  {
    n: 7, type: "mc",
    question: "For 38.45 + 21.7, which estimate is best?",
    choices: ["40", "60", "38", "100"], answer: "60",
    hints: [
      "Round each addend to the nearest whole number.",
      "The rounded addends are 38 and 22.",
      "Add them and match to a choice.",
    ],
    wrongFeedback:
      "Round to whole numbers: 38 + 22 = 60. The exact sum is 60.15 - B is almost exact. A estimates only one addend; C just copies the first number; D is far too big.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lily estimates 6,782 - 3,914 by rounding both numbers to the nearest ten: 6,780 - 3,910 = 2,870. She then writes: \"The real answer is 2,870.\" Find Lily's mistake.",
    answer: "An estimate is not the exact answer - the exact difference is 2,868", accept: ["Lily's mistake: an ESTIMATE is close to the answer, not equal to it. Her estimation work is fine, but the exact difference is 2,868.", "The exact difference is 2,868, not 2,870", "2,868", "The exact difference is 2,868", "2,868, not 2,870", "Not 2,870 - it is 2,868"],
    visual: {
      kind: "numberLine",
      min: 2800,
      max: 2950,
      step: 50,
      points: [
        { value: 2868, label: "exact: 2,868", tone: "result" },
        { value: 2870, label: "Lily's estimate: 2,870" },
      ],
      caption:
        "Lily's estimate, 2,870, and the exact difference, 2,868, are neighbours — but neighbours are not the same number. An estimate is close, never 'the real answer'.",
    },
    hints: [
      "Compute the exact difference 6,782 - 3,914. Do you get 2,870?",
      "Her rounded subtraction itself is correct. So what exactly did she claim that is wrong?",
      "The error is one word deep: she called an estimate \"the real answer.\" State the exact difference.",
    ],
    wrongFeedback:
      "Lily's estimate of 2,870 is a good estimate - but an estimate is close, not exact. The exact difference is 6,782 - 3,914 = 2,868.",
  },
  {
    n: 9, type: "short",
    question: "Two crates hold 1,476 kg and 2,308 kg. About how many kilograms do the two crates hold in total? Round to the nearest hundred.",
    answer: "About 3,800 kg", accept: ["3,800 kg", "about 3800", "3,800"],
    visual: {
      kind: "numberLine",
      min: 3000,
      max: 4200,
      step: 100,
      points: [
        { value: 3784, label: "exact: 3,784" },
        { value: 3800, label: "estimate: about 3,800", tone: "result" },
      ],
      caption:
        "Rounded to the nearest hundred, 1,500 + 2,300 lands at about 3,800 kg — right beside the exact 3,784 kg.",
    },
    hints: [
      "Round each mass to the nearest hundred - check each tens digit.",
      "1,476 rounds up to 1,500; 2,308 rounds down to 2,300.",
      "Add the rounded masses.",
    ],
    wrongFeedback:
      "1,476 -> 1,500 and 2,308 -> 2,300. The exact total is 3,784 kg, so 3,800 is a close estimate.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A student answers: 4.96 + 2.08 = 6.14. (a) Estimate the sum. (b) Is 6.14 reasonable? (c) Give the correct sum.",
    answer: "(a) About 7 (b) No (c) 7.04", accept: ["About 7; no; 7.04", "7; no; 7.04", "About 7, no, 7.04"],
    visual: {
      kind: "numberLine",
      min: 5,
      max: 8,
      step: 0.5,
      points: [
        { value: 6.14, label: "claimed: 6.14", tone: "b" },
        { value: 7, label: "estimate: about 7", tone: "attention" },
        { value: 7.04, label: "exact: 7.04", tone: "result" },
      ],
      caption:
        "Round first: 4.96 is about 5 and 2.08 is about 2, so the sum should land near 7 — and it does, at 7.04. The claimed 6.14 lands far away: not reasonable.",
    },
    hints: [
      "Round each addend to the nearest whole number and add - that is part (a).",
      "Compare 6.14 with your estimate: is a gap of about 0.9 reasonable for two roundings?",
      "Redo the exact addition column by column, watching BOTH regroups (hundredths, then tenths).",
    ],
    wrongFeedback:
      "In the exact work, the hundredths column 6 + 8 = 14 regroups a tenth, and the tenths column 9 + 0 + 1 = 10 regroups a one. Dropping the second regroup leaves the answer short by almost 1.",
  },
];
