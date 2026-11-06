// Lesson U03 L5 - transcribed from curriculum/content/U03-L5-estimation-reasonableness.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L5_GOAL =
  "I can estimate a product or a quotient before I calculate, put benchmark bounds around the answer on a number line, and use those bounds to tell whether a finished answer is reasonable - or impossible.";

export const U03L5_VOCAB = [
  { term: "Estimate", def: "a close-enough answer found with rounded numbers, used to predict or to check." },
  { term: "Benchmark bounds", def: "a low number and a high number the true answer must sit between, found by rounding both numbers down (low) and both numbers up (high). For a quotient, trap it with easy multiples of the divisor just below and just above the dividend instead." },
  { term: "Compatible numbers", def: "numbers close to the real ones that divide or multiply easily (for 258 / 6, use 240 / 6)." },
  { term: "Reasonable", def: "an answer that fits inside the benchmark bounds. Outside the bounds = impossible." },
];

export const U03L5_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "A class buys 36 notebooks at $4.80 each. About how much will they cost? Step 1: Look at the place-value chart for 4.80: 4 ones, 8 tenths, 0 hundredths. The 8 tenths push 4.80 up, so 4.80 rounds to 5. Step 2: Round the other number too: 36 rounds to 40. Estimate: 40 x 5 = about $200. Step 3: Set benchmark bounds. Round both numbers DOWN: 30 x 4 = 120. Round both numbers UP: 40 x 5 = 200. On the estimation number line (0 to 250, marked every 50), shade the stretch from 120 to 200 and say it plainly: the true cost must be between $120 and $200. Step 4: Check later against the exact product: 36 x 4.80 = $172.80 - inside the bounds, so it is reasonable. An answer like $1,728 or $17.28 would fall outside and would be impossible.",
  selfExplanation: {
    prompt: "Why do we round BOTH numbers down for the low bound and BOTH numbers up for the high bound?",
    choices: [
      "It makes the estimate exact",
      "Rounding both down gives a product that must be too small, and rounding both up gives one that must be too big - so the true answer is trapped between them",
      "It does not matter which way we round",
    ],
    answer: "Rounding both down gives a product that must be too small, and rounding both up gives one that must be too big - so the true answer is trapped between them",
  },
  paired:
    "Estimate 28 x 6.2, and give the benchmark bounds. -> 28 -> 30 and 6.2 -> 6, so about 180. Bounds: 20 x 6 = 120 and 30 x 7 = 210 - the answer must be between 120 and 210. (Exact: 173.6, inside.)",
  faded:
    "\"Estimate 52 x 3.7. 52 rounds to 50. 3.7 rounds to ___. So the estimate is 50 x ___ = ___.\" -> 4; 4; 200 (Exact: 192.4, inside the bounds 50 x 3 = 150 and 60 x 4 = 240.)",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 250, step: 50,
      points: [{ value: 172.8, label: "exact: $172.80", tone: "result" }],
      bracket: { from: 120, to: 200, label: "bounds: $120 to $200" },
      caption: "Round both numbers down for the low bound, 30 × 4 = 120, and both numbers up for the high bound, 40 × 5 = 200. The true cost of 36 × $4.80 must sit inside the shaded bracket — and the exact product, $172.80, does.",
    },
    paired: {
      kind: "numberLine", min: 100, max: 220, step: 20,
      points: [{ value: 173.6, label: "exact: 173.6", tone: "result" }],
      bracket: { from: 120, to: 210, label: "bounds: 120 to 210" },
      caption: "For 28 × 6.2: round both down, 20 × 6 = 120, and both up, 30 × 7 = 210. The answer must sit inside the bracket — the exact product, 173.6, does, close to the estimate of about 180.",
    },
  },
};

export const U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate the product: 47 x 3.2.",
    answer: "About 150", accept: ["150", "about 150"],
    hints: [
      "What does 47 round to? What does 3.2 round to?",
      "Look at the place-value chart: 3.2 is 3 ones and 2 tenths, so it rounds down to 3; 47 rounds up to 50. Multiply the rounded numbers.",
      "50 x 3 = 150.",
    ],
    wrongFeedback:
      "You rounded only one number, so that is not an estimate yet. Round BOTH numbers to easy numbers first - 50 x 3 - then multiply. An estimate is a quick prediction, not a half-finished calculation.",
  },
  {
    n: 2, type: "short",
    question: "Estimate the quotient: 186 / 6.",
    answer: "About 30", accept: ["30", "about 30"],
    hints: [
      "Which nearby number divides evenly by 6 - 180 or 190?",
      "On the estimation number line, 186 sits between 180 and 240, and 180 / 6 = 30 while 240 / 6 = 40, so the answer is just above 30.",
      "180 / 6 = 30.",
    ],
    wrongFeedback:
      "Use a compatible number: swap 186 for 180, which divides by 6 cleanly — 180 / 6 = 30, so the estimate is about 30.",
    visual: {
      kind: "numberLine", min: 150, max: 270, step: 30,
      points: [
        { value: 180, label: "180 ÷ 6 = 30" },
        { value: 240, label: "240 ÷ 6 = 40" },
        { value: 186, label: "186", tone: "attention" },
      ],
      caption: "186 sits just past 180 on the line. 180 ÷ 6 = 30 and 240 ÷ 6 = 40, so the quotient of 186 ÷ 6 sits just above 30.",
    },
  },
  {
    n: 3, type: "short",
    question: "Fill in the benchmark bounds: 62 x 4.8 must be between ___ and ___. Then give a best estimate.",
    answer: "Between 240 and 350; best estimate about 300", accept: ["240 and 350", "between 240 and 350", "240, 350; about 300", "240 and 350; 300"],
    hints: [
      "For the low bound, which way do you round both numbers? For the high bound?",
      "Mark it on the estimation number line: round 62 down to 60 and 4.8 down to 4 for one end; round 62 up to 70 and 4.8 up to 5 for the other end.",
      "Low: 60 x 4 = 240. High: 70 x 5 = 350. Best estimate: 60 x 5 = 300.",
    ],
    wrongFeedback:
      "That bound does not trap anything. For the LOW bound round BOTH numbers down; for the HIGH bound round BOTH numbers up. The true answer must fit between them.",
  },
  {
    n: 4, type: "short",
    question: "Fill in the benchmark bounds: 252 / 8 must be between ___ and ___.",
    answer: "Between 30 and 40", accept: ["30 and 40", "30, 40"],
    hints: [
      "Which multiples of 8 sit just below and just above 252, and divide easily?",
      "On the estimation number line, 240 and 320 are the easy multiples of 8 around 252. Divide each by 8.",
      "240 / 8 = 30 and 320 / 8 = 40, so the quotient is between 30 and 40.",
    ],
    wrongFeedback:
      "Trap the quotient with easy multiples of 8: 240 / 8 = 30 sits just below 252, and 320 / 8 = 40 above it. So 252 / 8 is between 30 and 40.",
  },
  {
    n: 5, type: "mc",
    question: "The best estimate for 29 x $6.10 is:",
    choices: ["$18", "$180", "$1,800", "$60"], answer: "$180",
    hints: [
      "Round each number to one easy number, then multiply.",
      "On the place-value chart, $6.10 is just over 6 dollars, and 29 is just under 30. Multiply 30 x 6 on the estimation number line - it lands near 180, nowhere near 18 or 1,800.",
      "30 x $6 = $180 (exact product $176.90).",
    ],
    wrongFeedback:
      "Round both numbers once: 29 is about 30 and $6.10 is about $6, and 30 x 6 = $180. The $18 and $1,800 choices are the same digits with the point slid — the estimate kills both.",
  },
  {
    n: 6, type: "mc",
    question: "Which quotient is reasonable for 48.6 / 6?",
    choices: ["0.81", "8.1", "81", "810"], answer: "8.1",
    hints: [
      "Estimate first: about how big should 48.6 / 6 be?",
      "Bounds on the estimation number line: 42 / 6 = 7 and 54 / 6 = 9, so the quotient must be between 7 and 9. Only one choice sits there.",
      "48.6 / 6 = 8.1.",
    ],
    wrongFeedback:
      "Bound it before choosing: 42 / 6 = 7 and 54 / 6 = 9, so the quotient must sit between 7 and 9. Only 8.1 lives there.",
  },
  {
    n: 7, type: "short",
    question: "A school buys 18 concert tickets at $12.90 each. Estimate the total cost.",
    answer: "About $260", accept: ["260", "$260", "about 260", "about $260", "About $230", "About $240", "230", "240"],
    hints: [
      "Do you need the exact total, or an estimate? Which two rounded numbers will you multiply?",
      "$12.90 on the place-value chart is 12 ones and 9 tenths - it rounds up to $13. 18 rounds to 20. Picture the number line: the total must be under 20 x $13.",
      "20 x $13 = $260.",
    ],
    wrongFeedback:
      "Round each number once — 18 up to 20, $12.90 up to $13 — and multiply: 20 x $13 = about $260. (Rounding both up makes this the high side; the exact total, $232.20, sits below it.)",
  },
  {
    n: 8, type: "short",
    question: "A 147 L tank of water is poured equally into 3 containers. Estimate how many litres go into each container.",
    answer: "About 50 L", accept: ["50", "50 L", "about 50", "about 50 L"],
    hints: [
      "Which nearby number is easy to divide by 3?",
      "On the estimation number line, 147 sits just below 150, and 150 / 3 = 50, while 120 / 3 = 40 - so each container gets between 40 L and 50 L, very close to 50 L.",
      "150 / 3 = 50 L.",
    ],
    wrongFeedback:
      "Pick the nearby number that divides by 3: 150 / 3 = 50, and 147 sits just below 150, so each container gets about 50 L.",
    visual: {
      kind: "numberLine", min: 110, max: 160, step: 10,
      points: [
        { value: 120, label: "120 ÷ 3 = 40 L" },
        { value: 150, label: "150 ÷ 3 = 50 L" },
        { value: 147, label: "147 L", tone: "attention" },
      ],
      caption: "147 L sits just below 150. Poured into 3 containers: 120 ÷ 3 = 40 and 150 ÷ 3 = 50 trap each container's amount between 40 L and 50 L — and 147 sits so close to 150 that each share is very close to 50 L.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya calculates 14 x 2.6 = 364. Use benchmark bounds to show why 364 cannot be right, and write the correct product.",
    answer: "36.4", accept: ["14 x 2.6 = 36.4", "Between 20 and 60; 36.4"],
    hints: [
      "Before looking at Maya's digits, what are the benchmark bounds for 14 x 2.6?",
      "Put the bounds on the estimation number line: 20 on the left, 60 on the right. Where does 364 fall? Where does 36.4 fall?",
      "Bounds are 20 and 60; 14 x 2.6 = 36.4.",
    ],
    wrongFeedback:
      "Check the size before the digits. 14 x 2.6 must be between 20 and 60, so 364 is impossible - the decimal point has slid. The digits 364 are right; the point belongs in 36.4.",
    visual: {
      kind: "numberLine", min: 0, max: 400, step: 100,
      points: [{ value: 364, label: "Maya: 364", tone: "b" }],
      bracket: { from: 20, to: 60, label: "bounds: 20 to 60" },
      caption: "The benchmark bounds for 14 × 2.6 are the small bracket on the left: round both down, 10 × 2 = 20, and both up, 20 × 3 = 60. Maya's answer, 364, lands far outside the bracket — no answer out there can be right.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - bounds verdict",
    question:
      "Sam says 82 x 5.4 = 44.28. Is Sam's answer reasonable? Give the benchmark bounds and the correct product.",
    answer: "442.8", accept: ["No; 442.8", "No - between 400 and 540; 442.8", "Not reasonable; 442.8"],
    hints: [
      "What do you get when you round both numbers down, and when you round both numbers up?",
      "On the estimation number line, mark 400 and 540 and shade between them. Sam's 44.28 is not even close to the shaded stretch - compare its size with 442.8.",
      "Bounds: 400 to 540; 82 x 5.4 = 442.8.",
    ],
    wrongFeedback:
      "Use the bounds before the digits: 82 x 5.4 must land between 400 and 540. Sam's 44.28 is ten times too small - the point has slid. The digits are right; the product is 442.8.",
    visual: {
      kind: "numberLine", min: 0, max: 600, step: 100,
      points: [{ value: 44.28, label: "Sam: 44.28", tone: "b" }],
      bracket: { from: 400, to: 540, label: "bounds: 400 to 540" },
      caption: "The benchmark bounds for 82 × 5.4: round both down, 80 × 5 = 400, and both up, 90 × 6 = 540. The true product must sit inside the bracket. Sam's answer, 44.28, lands far to the left of it — not even close.",
    },
  },
];
