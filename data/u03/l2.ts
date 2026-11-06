// Lesson U03 L2 - transcribed from curriculum/content/U03-L2-dividing-natural-numbers.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L2_GOAL =
  "I can divide a 3-digit number by a 1-digit or 2-digit number using the standard algorithm - and when there is a remainder in a sharing problem that can be split, I keep dividing into tenths and hundredths and write the quotient as a decimal.";

export const U03L2_VOCAB = [
  { term: "Dividend", def: "the amount being divided up. In 85 / 4, the dividend is 85." },
  { term: "Divisor", def: "the number we divide by - the size of each group, or the number of groups. In 85 / 4, the divisor is 4." },
  { term: "Quotient", def: "the answer to a division. In 85 / 4 = 21.25, the quotient is 21.25." },
  { term: "Remainder", def: "what is left over when a division does not come out even. In THIS lesson the things being shared can be split into tenths and hundredths, so we trade the remainder into the next, smaller place and keep dividing until it runs out. (Later, in L6, you will meet stories where the answer must stay whole - there the remainder is handled differently.)" },
];

export const U03L2_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "Divide 372 / 3. Estimate first: on the number line, 360 / 3 = 120 and 390 / 3 = 130, so the quotient must land between 120 and 130. Step 1: Hundreds. 3 hundreds / 3 = 1 hundred. Write 1 in the hundreds place of the quotient. Step 2: Tens. 7 tens / 3 = 2 tens, remainder 1 ten. Write 2 in the tens place. Step 3: Ones. Trade the remainder: 1 ten is 10 ones, and 10 + 2 ones = 12 ones. 12 ones / 3 = 4 ones. So 372 / 3 = 124 - between 120 and 130 on the line, as estimated, and 124 x 3 = 372 checks it. Model: the place-value chart with hundreds, tens, and ones each divided in turn, beside the estimation number line with the quotient 124 marked between 120 and 130.",
  selfExplanation: {
    prompt: "In Step 3, why did we divide 12, when the dividend only shows a 2 in the ones place?",
    choices: [
      "The remainder 1 ten was traded for 10 ones and joined the 2 ones",
      "We borrowed a 1 from the quotient",
      "Ones are always made into 12",
    ],
    answer: "The remainder 1 ten was traded for 10 ones and joined the 2 ones",
  },
  paired: "Divide 484 / 4. -> 484 / 4 = 121",
  faded:
    "\"695 / 5: 6 hundreds / 5 = 1, remainder 1 -> 19 tens / 5 = 3, remainder 4 -> 45 ones / 5 = ___, so 695 / 5 = ___\" -> 9; 139",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 110, max: 140, step: 10,
      points: [
        { value: 120, label: "120 = 360 ÷ 3" },
        { value: 130, label: "130 = 390 ÷ 3" },
        { value: 124, label: "124", tone: "result" },
      ],
      bracket: { from: 120, to: 130, label: "the quotient must land in here" },
      caption: "Estimate first: 360 ÷ 3 = 120 and 390 ÷ 3 = 130 trap the quotient of 372 ÷ 3 inside the bracket. The exact quotient, 124, lands inside — and 124 × 3 = 372 checks it.",
    },
  },
};

export const U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Divide: 528 / 4.",
    answer: "132",
    hints: [
      "Start with the hundreds: 5 hundreds / 4 is what, with what remainder?",
      "On the chart: 5 / 4 = 1, remainder 1 -> 12 tens / 4 = 3 -> 8 ones / 4 = 2.",
      "528 / 4 = 132.",
    ],
    wrongFeedback:
      "Divide place by place on the chart: 5 hundreds / 4 = 1 remainder 1; 12 tens / 4 = 3; 8 ones / 4 = 2. So 528 / 4 = 132. Check: 132 x 4 = 528.",
  },
  {
    n: 2, type: "short",
    question: "Divide: 945 / 5.",
    answer: "189",
    hints: [
      "Estimate first: 900 / 5 and 1,000 / 5 give which two benchmarks on the line?",
      "On the chart: 9 hundreds / 5 = 1, remainder 4 -> 44 tens / 5 = 8, remainder 4 -> 45 ones / 5 = 9.",
      "945 / 5 = 189.",
    ],
    wrongFeedback:
      "Keep the remainders moving down the chart: 9 / 5 = 1 r 4; 44 / 5 = 8 r 4; 45 / 5 = 9. So 945 / 5 = 189 — between the estimates 900 / 5 = 180 and 1,000 / 5 = 200.",
  },
  {
    n: 3, type: "short",
    question: "Divide: 702 / 18.",
    answer: "39",
    hints: [
      "18 does not go into 7, or into 70 how many times? Use a benchmark: 18 x 4 = 72 is a little too big.",
      "On the chart: 70 tens / 18 = 3 tens, remainder 16 tens -> 162 ones / 18 = 9 ones. Check on the line: 18 x 40 = 720, so the quotient is just under 40.",
      "702 / 18 = 39.",
    ],
    wrongFeedback:
      "Test the tens first: 18 x 4 = 72 overshoots 70 tens, so 3 tens, remainder 16 tens; then 162 / 18 = 9. So 702 / 18 = 39 — just under 40, matching 18 x 40 = 720.",
  },
  {
    n: 4, type: "short",
    question: "Divide: 78 / 5. Write the quotient as a decimal.",
    answer: "15.6",
    hints: [
      "78 / 5 = 15 with what remainder - and is a remainder allowed to be the ending?",
      "Trade the remainder on the chart: remainder 3 ones is 30 tenths. 30 tenths / 5 = 6 tenths. On the line, the quotient sits between 15 and 16.",
      "78 / 5 = 15.6.",
    ],
    wrongFeedback:
      "A remainder is not the end of a division. Trade it for the next place value - 3 ones is 30 tenths - and keep dividing. In this lesson, final answers are decimals, never 'r' answers - because lengths and amounts here can always be split further.",
    visual: {
      kind: "numberLine", min: 14, max: 17, step: 1,
      points: [
        { value: 15, label: "15" },
        { value: 16, label: "16" },
      ],
      bracket: { from: 15, to: 16, label: "78 ÷ 5: ?" },
      caption: "75 ÷ 5 = 15 and 80 ÷ 5 = 16, so the quotient of 78 ÷ 5 lands inside the bracket. The remainder does not end the division — it trades into tenths and the quotient lands partway across.",
    },
  },
  {
    n: 5, type: "mc",
    question: "45 / 4, written as a decimal, is:",
    choices: ["11 r 1", "11.25", "11.1", "12.25"], answer: "11.25",
    hints: [
      "Which option is not even a decimal answer? Then estimate: 44 / 4 = 11 and 48 / 4 = 12, so the quotient is between 11 and 12.",
      "Keep dividing on the chart: remainder 1 one is 10 tenths; 10 tenths / 4 = 2, remainder 2; 2 tenths is 20 hundredths; 20 hundredths / 4 = 5.",
      "45 / 4 = 11.25.",
    ],
    wrongFeedback:
      "A remainder answer is not a decimal answer. Keep trading down: remainder 1 one = 10 tenths, 10 / 4 = 2 r 2; 2 tenths = 20 hundredths, 20 / 4 = 5. So 45 / 4 = 11.25.",
  },
  {
    n: 6, type: "mc",
    question: "376 / 16 is:",
    choices: ["23 r 8", "23.5", "23.8", "25.3"], answer: "23.5",
    hints: [
      "Estimate on the line first: 16 x 20 = 320 and 16 x 25 = 400, so the quotient is between 20 and 25. Which options does that rule out?",
      "On the chart: 37 tens / 16 = 2, remainder 5 -> 56 ones / 16 = 3, remainder 8 -> trade the 8 ones for 80 tenths; 80 tenths / 16 = 5 tenths.",
      "376 / 16 = 23.5.",
    ],
    wrongFeedback:
      "The quotient is trapped between 20 and 25 (16 x 20 = 320, 16 x 25 = 400), which already kills 25.3. Divide on: remainder 8 ones = 80 tenths, 80 / 16 = 5 tenths — 376 / 16 = 23.5.",
  },
  {
    n: 7, type: "short",
    question: "$135 is shared equally among 6 kids. How much does each kid get?",
    answer: "$22.50", accept: ["22.50", "22.5", "$22.5"],
    hints: [
      "Write the division, and estimate: between which two benchmark shares does it fall?",
      "120 / 6 = 20 and 150 / 6 = 25, so the share is between $20 and $25. On the chart: 13 tens / 6 = 2, remainder 1 -> 15 ones / 6 = 2, remainder 3 -> 30 tenths / 6 = 5 tenths.",
      "135 / 6 = 22.5, which as money is $22.50.",
    ],
    wrongFeedback:
      "Money can be split, so keep dividing: 13 / 6 = 2 r 1; 15 / 6 = 2 r 3; 30 tenths / 6 = 5 tenths. Each kid gets $22.50 — between the $20 and $25 benchmarks.",
    visual: {
      kind: "numberLine", min: 15, max: 30, step: 5,
      points: [
        { value: 20, label: "$20 = $120 ÷ 6" },
        { value: 25, label: "$25 = $150 ÷ 6" },
      ],
      bracket: { from: 20, to: 25, label: "each kid's share: ?" },
      caption: "120 ÷ 6 = 20 and 150 ÷ 6 = 25 trap the share: $135 shared among 6 kids gives each kid an amount inside the bracket.",
    },
  },
  {
    n: 8, type: "short",
    question: "A 258 cm ribbon is cut into 12 equal pieces. How long is each piece?",
    answer: "21.5 cm", accept: ["21.5", "21.5cm"],
    hints: [
      "What division finds one piece's length, and what is your benchmark estimate?",
      "Estimate on the line: 240 / 12 = 20 and 264 / 12 = 22, so each piece is between 20 cm and 22 cm. On the chart: 25 tens / 12 = 2, remainder 1 -> 18 ones / 12 = 1, remainder 6 -> 60 tenths / 12 = 5 tenths.",
      "258 / 12 = 21.5 cm.",
    ],
    wrongFeedback:
      "Divide on past the ones: 25 / 12 = 2 r 1; 18 / 12 = 1 r 6; 60 tenths / 12 = 5 tenths. Each piece is 21.5 cm — inside the 20 to 22 cm estimate.",
    visual: {
      kind: "numberLine", min: 18, max: 24, step: 2,
      points: [
        { value: 20, label: "20 cm = 240 ÷ 12" },
        { value: 22, label: "22 cm = 264 ÷ 12" },
      ],
      bracket: { from: 20, to: 22, label: "each piece: ?" },
      caption: "240 ÷ 12 = 20 and 264 ÷ 12 = 22 trap each piece of the 258 cm ribbon: every piece lands inside the bracket.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom divides 67 / 2. He writes: \"67 / 2 = 33.1, because the quotient is 33 and the remainder 1 goes after the decimal point.\" Find Tom's mistake and write the correct quotient.",
    answer: "33.5", accept: ["33.50", "67 / 2 = 33.5", "Tom copied the remainder as the decimal; 33.5"],
    hints: [
      "After the remainder 1, what is the next step - writing it down, or trading and dividing it?",
      "Check on the number line: 33.5 is exactly halfway between 33 and 34, and half of 67 should sit halfway between 66 / 2 and 68 / 2 - that is, between 33 and 34, in the middle. Tom's 33.1 sits almost on top of 33.",
      "1 one = 10 tenths; 10 tenths / 2 = 5 tenths; 67 / 2 = 33.5.",
    ],
    wrongFeedback:
      "You wrote the remainder itself as the tenths digit. The remainder still has to be divided: 1 one is 10 tenths, and 10 tenths / 2 is 5 tenths - so the quotient is 33.5. Check it on the number line: it must sit halfway between 33 and 34.",
    visual: {
      kind: "numberLine", min: 32, max: 35, step: 1,
      points: [
        { value: 33, label: "33" },
        { value: 34, label: "34" },
        { value: 33.1, label: "Tom: 33.1", tone: "b" },
      ],
      caption: "Tom's quotient, 33.1, sits almost on top of 33. But half of 67 must sit halfway between 66 ÷ 2 = 33 and 68 ÷ 2 = 34 — the true quotient sits in the middle of this stretch, not at its edge.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - estimation / number line",
    question:
      "Without dividing yet, say between which two whole numbers 83 / 5 must land. Then divide and write the exact quotient as a decimal.",
    answer: "Between 16 and 17; 83 / 5 = 16.6", accept: ["16 and 17; 16.6", "Between 16 and 17; 16.6"],
    hints: [
      "Which multiples of 5 sit just below and just above 83, and what do they give when divided by 5?",
      "On the estimation number line: 80 / 5 = 16 and 85 / 5 = 17, so the quotient is trapped between them. Now divide on the chart: remainder 3 ones is 30 tenths, and 30 tenths / 5 = 6 tenths.",
      "83 / 5 = 16.6, between 16 and 17 as predicted.",
    ],
    wrongFeedback:
      "Trap the quotient before dividing: 80 / 5 = 16 and 85 / 5 = 17, so the answer sits between 16 and 17. Then divide the remainder: 3 ones = 30 tenths, 30 / 5 = 6 tenths - 16.6, inside the trap.",
    visual: {
      kind: "numberLine", min: 15, max: 18, step: 1,
      points: [
        { value: 16, label: "16 = 80 ÷ 5" },
        { value: 17, label: "17 = 85 ÷ 5" },
      ],
      bracket: { from: 16, to: 17, label: "83 ÷ 5: ?" },
      caption: "Before dividing: 80 ÷ 5 = 16 and 85 ÷ 5 = 17, and 83 sits between 80 and 85 — so the quotient of 83 ÷ 5 is trapped inside the bracket. Divide, and the decimal quotient must land in there.",
    },
  },
];
