// Lesson U03 L4 - transcribed from curriculum/content/U03-L4-dividing-decimals.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L4_GOAL =
  "I can divide a decimal by a whole number by sharing a count of tenths or hundredths, keep the quotient's decimal point aligned with the dividend's, trade tenths for hundredths when I need to keep dividing - and use an estimate to prove the quotient is the right size.";

export const U03L4_VOCAB = [
  { term: "Dividend", def: "the amount being divided or shared out. In 7.2 / 3, the dividend is 7.2." },
  { term: "Divisor", def: "the number of equal shares (or the size of each share). In 7.2 / 3, the divisor is 3. In this unit the divisor is always a whole number." },
  { term: "Quotient", def: "the answer to a division: the size of one equal share. In 7.2 / 3, the quotient is 2.4." },
  { term: "Place value", def: "the value of a digit because of where it sits: ones, tenths, hundredths. Dividing is done place by place, and a leftover tenth can be traded for 10 hundredths." },
];

export const U03L4_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "Divide 7.2 / 3. Step 1: Estimate first. 7.2 sits between 6 and 9 on the number line, so 7.2 / 3 sits between 6 / 3 = 2 and 9 / 3 = 3. The quotient must land between 2 and 3. Step 2: Rename by place value. 7.2 is 72 tenths (place-value chart: 7 ones = 70 tenths, plus 2 tenths). The dividend's point marks where the ones end - the quotient's point goes directly above it. Step 3: Share the count. 72 tenths / 3 = 24 tenths. Step 4: Rename back. 24 tenths = 2.4. Check against the estimate: 2.4 is between 2 and 3. Check by multiplying back: 2.4 x 3 = 7.2.",
  selfExplanation: {
    prompt: "Why is 7.2 / 3 equal to 2.4 and not 24?",
    choices: [
      "Because we always move the point one place",
      "Because 7.2 is 72 tenths, so each share is 24 tenths, which is 2.4 - and the estimate said the answer sits between 2 and 3",
      "Because division always makes a decimal",
    ],
    answer: "Because 7.2 is 72 tenths, so each share is 24 tenths, which is 2.4 - and the estimate said the answer sits between 2 and 3",
  },
  paired: "Divide 8.4 / 4. -> 84 tenths / 4 = 21 tenths = 2.1",
  faded:
    "\"9.6 / 3: estimate between 9 / 3 = 3 and 12 / 3 = 4. 96 tenths / 3 = 32 tenths, so 9.6 / 3 = ___\" -> 3.2",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 4, step: 1,
      points: [
        { value: 2, label: "2 = 6 ÷ 3" },
        { value: 3, label: "3 = 9 ÷ 3" },
        { value: 2.4, label: "2.4", tone: "result" },
      ],
      bracket: { from: 2, to: 3, label: "7.2 ÷ 3 must land in here" },
      caption: "Estimate first: 7.2 sits between 6 and 9, so 7.2 ÷ 3 sits between 6 ÷ 3 = 2 and 9 ÷ 3 = 3. Rename to tenths — 72 tenths ÷ 3 = 24 tenths — and the quotient, 2.4, lands inside the bracket.",
    },
    paired: {
      kind: "numberLine", min: 0, max: 4, step: 1,
      points: [
        { value: 2, label: "2 = 8 ÷ 4" },
        { value: 3, label: "3 = 12 ÷ 4" },
        { value: 2.1, label: "2.1", tone: "result" },
      ],
      bracket: { from: 2, to: 3, label: "8.4 ÷ 4 must land in here" },
      caption: "8.4 sits between 8 and 12, so each of the 4 shares sits between 8 ÷ 4 = 2 and 12 ÷ 4 = 3. Eighty-four tenths ÷ 4 = 21 tenths = 2.1 — inside the bracket.",
    },
  },
};

export const U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Divide: 6.9 / 3.",
    answer: "2.3",
    hints: [
      "Estimate first: 6.9 is close to 6, and 6 / 3 = 2, so the quotient is a little above 2. Now rename 6.9 as a count of tenths.",
      "Place-value chart: 6.9 is 69 tenths. Share the count into 3 equal parts, and keep the quotient's point aligned with the dividend's.",
      "69 tenths / 3 = 23 tenths = 2.3.",
    ],
    wrongFeedback:
      "Rename and share the count: 6.9 is 69 tenths, and 69 tenths / 3 = 23 tenths = 2.3 — just above the estimate of 2, as predicted.",
    visual: {
      kind: "numberLine", min: 1, max: 4, step: 1,
      points: [
        { value: 2, label: "2 = 6 ÷ 3" },
        { value: 3, label: "3 = 9 ÷ 3" },
      ],
      bracket: { from: 2, to: 3, label: "6.9 ÷ 3: ?" },
      caption: "6.9 is close to 6, and 6 ÷ 3 = 2 — so the quotient lands inside the bracket, a little above 2. Rename 6.9 as tenths and share the count into 3 parts.",
    },
  },
  {
    n: 2, type: "short",
    question: "Divide: 12.8 / 4.",
    answer: "3.2",
    hints: [
      "Estimate first: 12.8 sits between 12 and 16, so the quotient sits between 12 / 4 = 3 and 16 / 4 = 4. Now rename 12.8 as a count of tenths.",
      "Place-value chart: 12.8 is 128 tenths. Share the count into 4 equal parts.",
      "128 tenths / 4 = 32 tenths = 3.2.",
    ],
    wrongFeedback:
      "Rename and share: 12.8 is 128 tenths, and 128 tenths / 4 = 32 tenths = 3.2 — between the estimates 3 and 4.",
    visual: {
      kind: "numberLine", min: 2, max: 5, step: 1,
      points: [
        { value: 3, label: "3 = 12 ÷ 4" },
        { value: 4, label: "4 = 16 ÷ 4" },
      ],
      bracket: { from: 3, to: 4, label: "12.8 ÷ 4: ?" },
      caption: "12.8 sits between 12 and 16, so the quotient is trapped between 12 ÷ 4 = 3 and 16 ÷ 4 = 4. Rename 12.8 as tenths and share the count into 4 parts.",
    },
  },
  {
    n: 3, type: "short",
    question: "Divide: 0.96 / 6.",
    answer: "0.16",
    hints: [
      "The dividend is smaller than 1 - so the quotient is smaller than 1 too. Rename 0.96 as a count of hundredths.",
      "Place-value chart: 0.96 is 96 hundredths. Share the count into 6 equal parts; the quotient's point aligns with the dividend's, so the quotient starts 0.",
      "96 hundredths / 6 = 16 hundredths = 0.16.",
    ],
    wrongFeedback:
      "In this unit the divisor is a whole number - there is no point to move. Rename the dividend instead: 0.96 is 96 hundredths, and 96 hundredths / 6 = 16 hundredths = 0.16.",
    visual: {
      kind: "numberLine", min: 0, max: 1, step: 0.5,
      points: [
        { value: 0, label: "0" },
        { value: 1, label: "1" },
      ],
      bracket: { from: 0, to: 1, label: "0.96 ÷ 6: ?" },
      caption: "The dividend, 0.96, is smaller than 1 — so each of its 6 shares is smaller than 1 too, inside the bracket. Rename 0.96 as hundredths and share the count.",
    },
  },
  {
    n: 4, type: "short",
    question: "Divide: 7.5 / 5.",
    answer: "1.5",
    hints: [
      "Estimate first: 7.5 sits between 5 and 10, so the quotient sits between 5 / 5 = 1 and 10 / 5 = 2. Now rename 7.5 as a count of tenths.",
      "Place-value chart: 7.5 is 75 tenths. Share the count into 5 equal parts.",
      "75 tenths / 5 = 15 tenths = 1.5.",
    ],
    wrongFeedback:
      "Rename and share: 7.5 is 75 tenths, and 75 tenths / 5 = 15 tenths = 1.5 — between the estimates 1 and 2.",
    visual: {
      kind: "numberLine", min: 0, max: 3, step: 1,
      points: [
        { value: 1, label: "1 = 5 ÷ 5" },
        { value: 2, label: "2 = 10 ÷ 5" },
      ],
      bracket: { from: 1, to: 2, label: "7.5 ÷ 5: ?" },
      caption: "7.5 sits between 5 and 10, so the quotient is trapped between 5 ÷ 5 = 1 and 10 ÷ 5 = 2. Rename 7.5 as tenths and share the count into 5 parts.",
    },
  },
  {
    n: 5, type: "mc",
    question: "9.6 / 4 is:",
    choices: ["24", "2.4", "0.24", "4.6"], answer: "2.4",
    hints: [
      "Estimate before you choose: 9.6 sits between 8 and 12, so the quotient sits between 8 / 4 = 2 and 12 / 4 = 3. Only one choice lands there. (Choice 4.6 comes from subtracting, not dividing.)",
      "Place-value chart: 9.6 is 96 tenths. Share the count into 4 equal parts and rename.",
      "96 tenths / 4 = 24 tenths = 2.4.",
    ],
    wrongFeedback:
      "Your count, 24, is right - the size is not. 9.6 shared into 4 parts gives parts between 2 and 3, not parts below 1. Keep the quotient's point directly above the dividend's point: 24 tenths is 2.4.",
  },
  {
    n: 6, type: "mc",
    question: "Which quotient equals 1.44 / 6?",
    choices: ["2.4", "0.24", "24", "0.024"], answer: "0.24",
    hints: [
      "Estimate before you choose: 1.44 / 6 shares a number a bit above 1 into 6 parts, so each part is well under 1 - and under 0.5. Cross out every choice that is not.",
      "Place-value chart: 1.44 is 144 hundredths. Share the count into 6 equal parts.",
      "144 hundredths / 6 = 24 hundredths = 0.24.",
    ],
    wrongFeedback:
      "Estimate the size first: sharing about 1.5 into 6 parts gives parts well under 0.5. Rename: 1.44 is 144 hundredths, and 144 hundredths / 6 = 24 hundredths = 0.24.",
  },
  {
    n: 7, type: "short",
    question: "Four friends split a pizza bill of $18.60 equally. How much does each friend pay?",
    answer: "$4.65", accept: ["4.65", "$4.65 each"],
    hints: [
      "Estimate first: $18.60 is close to $20, and $20 / 4 = $5, so each share is a little under $5. Money is shared to hundredths - dollars and cents. Rename $18.60 as a count of cents.",
      "Place-value chart: $18.60 is 1860 cents. Share the count into 4 equal parts.",
      "1860 cents / 4 = 465 cents = $4.65. Check by multiplying back: $4.65 x 4 = $18.60.",
    ],
    wrongFeedback:
      "Money must land exactly on cents - hundredths. Share the cents: 1860 cents / 4 = 465 cents = $4.65. Check it by multiplying back: $4.65 x 4 = $18.60 exactly.",
  },
  {
    n: 8, type: "short",
    question: "A ribbon 5.4 m long is cut into 6 equal pieces. How long is each piece?",
    answer: "0.9 m", accept: ["0.9", "0.90 m", "0.90"],
    hints: [
      "Estimate first: 5.4 is close to 6, and 6 / 6 = 1, so each piece is a little under 1 m - smaller than 1, from a dividend bigger than 1. Now rename 5.4 as a count of tenths.",
      "Place-value chart: 5.4 is 54 tenths. Share the count into 6 equal parts, and place the result on the number line against your estimate.",
      "54 tenths / 6 = 9 tenths = 0.9 m.",
    ],
    wrongFeedback:
      "Sharing 5.4 into 6 equal parts makes each part smaller than the whole being shared. Your estimate said 'a little under 1' - trust it: the quotient is 0.9.",
    visual: {
      kind: "numberLine", min: 0, max: 2, step: 1,
      points: [{ value: 1, label: "1 m = 6 ÷ 6", tone: "attention" }],
      bracket: { from: 0, to: 1, label: "each piece: a little under 1 m — ?" },
      caption: "5.4 is close to 6, and 6 ÷ 6 = 1 — so each of the 6 pieces lands just left of the gold point, a little under 1 m, inside the bracket.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam says: \"8.4 / 2 = 42, because 84 / 2 = 42.\" Find Liam's mistake and write the correct quotient.",
    answer: "4.2", accept: ["42 tenths = 4.2", "8.4 / 2 = 4.2"],
    hints: [
      "Estimate 8.4 / 2 first. Is 42 anywhere near that estimate?",
      "Place-value chart: what is 8.4 a count of - ones, or tenths? Share that count into 2 parts, keep the quotient's point aligned with the dividend's, and rename the result.",
      "84 tenths / 2 = 42 tenths = 4.2.",
    ],
    wrongFeedback:
      "You divided the digits, 84 / 2 = 42, but 8.4 is 84 tenths - so each share is 42 tenths, which is 4.2. Check the size first: your estimate put the answer between 4 and 5, and 42 is nowhere near it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - estimation / representation",
    question:
      "The digits of 15.6 / 6 are 26. Use an estimate on the number line to place the decimal point, and write the quotient.",
    answer: "2.6", accept: ["26 tenths = 2.6", "15.6 / 6 = 2.6"],
    hints: [
      "Bracket the dividend on the number line: 15.6 sits between 12 and 18. What are 12 / 6 and 18 / 6? The quotient must land between them.",
      "Place-value chart: 15.6 is 156 tenths. 156 tenths / 6 = 26 of what unit? Align the quotient's point with the dividend's.",
      "26 tenths = 2.6 - between 2 and 3. (26 is far too big and 0.26 is far too small; the estimate rules both out.)",
    ],
    wrongFeedback:
      "Bracket first: 15.6 / 6 sits between 12 / 6 = 2 and 18 / 6 = 3. The digits 26 are 26 tenths - 2.6, inside the bracket. (26 is far too big; 0.26 far too small.)",
    visual: {
      kind: "numberLine", min: 1, max: 4, step: 1,
      points: [
        { value: 2, label: "2 = 12 ÷ 6" },
        { value: 3, label: "3 = 18 ÷ 6" },
      ],
      bracket: { from: 2, to: 3, label: "15.6 ÷ 6: ?" },
      caption: "The digits are 26 — the estimate decides where the point goes. 15.6 sits between 12 and 18, so the quotient is trapped between 12 ÷ 6 = 2 and 18 ÷ 6 = 3, inside the bracket.",
    },
  },
];
