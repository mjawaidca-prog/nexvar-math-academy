// Lesson U03 L3 - transcribed from curriculum/content/U03-L3-multiplying-decimals.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L3_GOAL =
  "I can multiply a decimal by a whole number and by another decimal by thinking in tenths and hundredths, and I can use an estimate on a number line to place the decimal point - and to prove my answer is the right size.";

export const U03L3_VOCAB = [
  { term: "Product", def: "the answer to a multiplication. 2.4 x 3 has product 7.2." },
  { term: "Place value", def: "the value of a digit because of where it sits: ones, tenths, hundredths. 2.4 is 24 tenths; 1.25 is 125 hundredths." },
  { term: "Estimate", def: "a quick, rounded calculation that predicts the size of the answer before you compute it, so you can check the decimal point afterwards." },
  { term: "Hundredths grid", def: "a 10 x 10 square worth 1 whole. Each column is 1 tenth (0.1); each small square is 1 hundredth (0.01). Used to see a decimal x decimal product." },
];

export const U03L3_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "Multiply 2.4 x 3. Step 1: Estimate first. 2.4 sits between 2 and 3 on the number line, so 2.4 x 3 sits between 2 x 3 = 6 and 3 x 3 = 9. The product must land between 6 and 9. Step 2: Rename by place value. 2.4 is 24 tenths (place-value chart: 2 ones = 20 tenths, plus 4 tenths). Step 3: Multiply the count. 24 tenths x 3 = 72 tenths. Step 4: Rename back. 72 tenths = 7 ones and 2 tenths = 7.2. Check against the estimate: 7.2 is between 6 and 9. The digits were 72, but the answer is 7.2 - the place value, not the digits alone, sets the point.",
  selfExplanation: {
    prompt: "Why is 2.4 x 3 equal to 7.2 and not 72?",
    choices: [
      "Because we always move the point one place",
      "Because 2.4 is 24 tenths, so the product is 72 tenths, which is 7.2",
      "Because multiplication makes numbers smaller",
    ],
    answer: "Because 2.4 is 24 tenths, so the product is 72 tenths, which is 7.2",
  },
  paired: "Multiply 1.6 x 4. -> 16 tenths x 4 = 64 tenths = 6.4",
  faded:
    "\"0.9 x 5: estimate is about 1 x 5 = 5. 9 tenths x 5 = 45 tenths, so 0.9 x 5 = ___\" -> 4.5",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 10, step: 1,
      points: [
        { value: 6, label: "6 = 2 × 3" },
        { value: 9, label: "9 = 3 × 3" },
        { value: 7.2, label: "7.2", tone: "result" },
      ],
      bracket: { from: 6, to: 9, label: "2.4 × 3 must land in here" },
      caption: "Estimate first: 2.4 sits between 2 and 3, so 2.4 × 3 sits between 2 × 3 = 6 and 3 × 3 = 9. Rename to tenths — 24 tenths × 3 = 72 tenths — and the product, 7.2, lands inside the bracket.",
    },
    paired: {
      kind: "numberLine", min: 0, max: 8, step: 1,
      jumps: [{ from: 0, to: 6.4, label: "jumps of 1.6", hops: 4 }],
      points: [{ value: 6.4, label: "6.4", tone: "result" }],
      caption: "Four jumps of 1.6: 1.6, 3.2, 4.8, 6.4. Sixteen tenths × 4 = 64 tenths = 6.4 — the last landing is the product.",
    },
  },
};

export const U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply: 3.2 x 4.",
    answer: "12.8",
    hints: [
      "Estimate first: 3.2 is close to 3, so the product is close to 3 x 4 = 12. Now rename 3.2 as a count of tenths.",
      "Place-value chart: 3.2 is 32 tenths. Multiply the count: 32 tenths x 4.",
      "32 x 4 = 128 tenths = 12.8, which matches the estimate.",
    ],
    wrongFeedback:
      "Rename before you multiply: 3.2 is 32 tenths, and 32 tenths x 4 = 128 tenths = 12.8 — right beside the estimate of about 12.",
  },
  {
    n: 2, type: "short",
    question: "Multiply: 0.7 x 6.",
    answer: "4.2",
    hints: [
      "The first factor is smaller than 1 - can the product still be bigger than 1? Estimate: 0.7 x 6 is a bit less than 1 x 6 = 6.",
      "Rename: 0.7 is 7 tenths. On the number line, 6 jumps of 0.7 land between 4 and 5.",
      "7 tenths x 6 = 42 tenths = 4.2.",
    ],
    wrongFeedback:
      "Count in tenths: 0.7 is 7 tenths, and 7 tenths x 6 = 42 tenths = 4.2. The product can pass 1 because six lots of 0.7 pile up past it.",
    visual: {
      kind: "numberLine", min: 0, max: 6, step: 1,
      points: [
        { value: 4, label: "4" },
        { value: 5, label: "5" },
      ],
      bracket: { from: 4, to: 5, label: "0.7 × 6: ?" },
      caption: "Six jumps of 0.7 land somewhere inside the bracket, between 4 and 5 — a bit less than 1 × 6 = 6. Rename 0.7 as tenths and multiply the count to find where.",
    },
  },
  {
    n: 3, type: "short",
    question: "Multiply: 1.25 x 24.",
    answer: "30", accept: ["30.00", "30.0"],
    hints: [
      "Estimate first: 1.25 is between 1 and 1.5, so the product is between 1 x 24 = 24 and 1.5 x 24 = 36. Now rename 1.25 as a count of hundredths.",
      "Place-value chart: 1.25 is 125 hundredths. Multiply the count: 125 x 24 = 3000.",
      "3000 hundredths = 30, which lands between 24 and 36.",
    ],
    wrongFeedback:
      "Rename to hundredths: 1.25 is 125 hundredths, and 125 x 24 = 3000 hundredths = 30 — inside the estimated 24 to 36.",
    visual: {
      kind: "numberLine", min: 20, max: 40, step: 4,
      points: [
        { value: 24, label: "24 = 1 × 24" },
        { value: 36, label: "36 = 1.5 × 24" },
      ],
      bracket: { from: 24, to: 36, label: "1.25 × 24: ?" },
      caption: "1.25 sits between 1 and 1.5, so the product is trapped between 1 × 24 = 24 and 1.5 × 24 = 36. Rename 1.25 as hundredths and multiply the count — the answer must land inside the bracket.",
    },
  },
  {
    n: 4, type: "short",
    question: "Multiply: 0.4 x 0.5.",
    answer: "0.2", accept: ["0.20"],
    hints: [
      "Both factors are smaller than 1. Should the product be bigger or smaller than 0.4?",
      "Hundredths grid: shade 4 columns (0.4) and 5 rows (0.5). Count the overlapping small squares.",
      "4 tenths x 5 tenths = 20 hundredths = 0.20 = 0.2.",
    ],
    wrongFeedback:
      "Look at the hundredths grid: 0.5 of 0.4 is a part of a part - 20 hundredths, 0.2. When both factors are smaller than 1, the product is smaller than both of them.",
  },
  {
    n: 5, type: "mc",
    question: "2.6 x 3 is:",
    choices: ["0.78", "7.8", "78", "5.6"], answer: "7.8",
    hints: [
      "Estimate before you choose: 2.6 x 3 is close to 3 x 3 = 9. Which choices are anywhere near 9?",
      "Place-value chart: 2.6 is 26 tenths. Multiply the count by 3. (Choice 5.6 is 2.6 + 3 - that is adding, not multiplying.)",
      "26 tenths x 3 = 78 tenths = 7.8.",
    ],
    wrongFeedback:
      "Your digits, 78, may be right - the size is not. 2.6 x 3 is close to 3 x 3 = 9, so the product must be near 9, not below 1. Rename the count: 78 tenths is 7.8. And 5.6 is 2.6 + 3 - you added; multiplying means 3 groups of 2.6.",
  },
  {
    n: 6, type: "mc",
    question: "Which product equals 0.3 x 0.6?",
    choices: ["1.8", "0.18", "18", "0.018"], answer: "0.18",
    hints: [
      "Both factors are smaller than 1, so the product must be smaller than 0.3. Cross out every choice that is not.",
      "Hundredths grid: 3 columns x 6 rows overlap in how many small squares?",
      "3 tenths x 6 tenths = 18 hundredths = 0.18.",
    ],
    wrongFeedback:
      "Before you place the point, say the estimate out loud: the product of two numbers under 1 must be under the smaller one, 0.3. Only 0.18 passes that check. The grid confirms it: 18 hundredths.",
  },
  {
    n: 7, type: "short",
    question: "A notebook costs $3.45. How much do 3 notebooks cost?",
    answer: "$10.35", accept: ["10.35"],
    hints: [
      "Estimate first: 3 notebooks at about $3.50 each cost about $10.50. Now rename $3.45 as a count of hundredths of a dollar (cents).",
      "Place-value chart: $3.45 is 345 cents. Multiply the count by 3. Money answers are written to hundredths - dollars and cents.",
      "345 cents x 3 = 1035 cents = $10.35.",
    ],
    wrongFeedback:
      "Work in cents: $3.45 is 345 cents, and 345 x 3 = 1035 cents = $10.35 in total — the cost of all 3 notebooks, not the price of each one.",
  },
  {
    n: 8, type: "short",
    question: "One strip of tape is 0.45 m long. How long are 8 strips placed end to end?",
    answer: "3.6 m", accept: ["3.6", "3.60 m", "3.60"],
    hints: [
      "Estimate first: 0.45 m is a bit less than half a metre, so 8 strips are a bit less than 8 x 0.5 m = 4 m. Now rename 0.45 as a count of hundredths.",
      "Place-value chart: 0.45 is 45 hundredths. Multiply the count by 8, then place the result on the number line against your estimate.",
      "45 hundredths x 8 = 360 hundredths = 3.60 m = 3.6 m.",
    ],
    wrongFeedback:
      "Rename to hundredths: 0.45 is 45 hundredths, and 45 hundredths x 8 = 360 hundredths = 3.6 m — just under the 4 m estimate.",
    visual: {
      kind: "numberLine", min: 0, max: 4, step: 0.5,
      points: [{ value: 4, label: "4 m = 8 × 0.5 m", tone: "attention" }],
      bracket: { from: 0, to: 4, label: "8 strips: a bit less than 4 m — ?" },
      caption: "Each strip, 0.45 m, is a bit less than half a metre, so 8 strips end to end land a bit less than 8 × 0.5 = 4 m — inside the bracket, just left of the gold point.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"1.2 x 3 = 36, because 12 x 3 = 36.\" Find Priya's mistake and write the correct product.",
    answer: "3.6", accept: ["36 tenths = 3.6", "1.2 x 3 = 3.6"],
    hints: [
      "Estimate 1.2 x 3 first. Is 36 anywhere near that estimate?",
      "Place-value chart: what is 1.2 a count of - ones, or tenths? Multiply that count by 3 and rename the result.",
      "12 tenths x 3 = 36 tenths = 3.6.",
    ],
    wrongFeedback:
      "You multiplied the digits, 12 x 3 = 36, but 1.2 is 12 tenths - so your answer is 36 tenths, which is 3.6. Check the size first: your estimate was about 3, and 36 is nowhere near it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - estimation / representation",
    question:
      "The digits of 12.5 x 4 are 500. Use an estimate on the number line to place the decimal point, and write the product.",
    answer: "50", accept: ["50.0", "500 tenths = 50"],
    hints: [
      "Round 12.5 to a benchmark on the number line: 12.5 is between 10 and 13. What are 10 x 4 and 13 x 4? The product must land between them.",
      "Place-value chart: 12.5 is 125 tenths. 125 tenths x 4 = 500 of what unit?",
      "500 tenths = 50 - between 40 and 52. (5.0 is too small and 500 is far too big; the estimate rules both out.)",
    ],
    wrongFeedback:
      "Place the point with the estimate, not the digits: 12.5 x 4 sits between 10 x 4 = 40 and 13 x 4 = 52. The digits 500 are 500 tenths - that is 50, the only landing inside the bounds.",
    visual: {
      kind: "numberLine", min: 35, max: 55, step: 5,
      points: [
        { value: 40, label: "40 = 10 × 4" },
        { value: 52, label: "52 = 13 × 4" },
      ],
      bracket: { from: 40, to: 52, label: "12.5 × 4: ?" },
      caption: "The digits are 500 — the estimate decides where the point goes. 12.5 sits between 10 and 13, so the product is trapped between 10 × 4 = 40 and 13 × 4 = 52, inside the bracket.",
    },
  },
];
