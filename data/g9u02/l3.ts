// Lesson G9U02 L3 - transcribed from curriculum/content/G9U02-exponent-laws.md
import type { PracticeItem } from "../u04";

export const G9U02L3_GOAL =
  "I can express any power of 10 as a decimal number and as a fraction, read the exponent of a power of 10 as a place-value shift, and write whole numbers and small decimals as a single digit times a power of 10.";

export const G9U02L3_VOCAB = [
  { term: "Power of 10", def: "10 raised to an integer exponent: 10⁴, 10⁰, 10⁻³. The exponent counts place-value steps from 1." },
  { term: "Place value", def: "the value of a digit's position: in 5,203 the 2 sits in the hundreds place, worth 2 × 10²." },
  { term: "Standard form", def: "an ordinary decimal number as usually written: 100,000 or 0.001 (as opposed to the power-of-10 form 10⁵ or 10⁻³)." },
  { term: "Magnitude", def: "the size scale of a number, named by its power of 10: 6,200 has the magnitude of thousands (between 10³ and 10⁴)." },
];

export const G9U02L3_TEACHING = {
  workedExample:
    "Give 10⁻² three faces. Step 1: As a power: 10⁻². Step 2: As a fraction: the negative exponent law gives 10⁻² = 1/10² = 1/100. Step 3: As a decimal: 1/100 = 0.01 - the hundredths place. Say it plainly: each step down the ladder divides by 10 and moves the decimal point one place left: 10² = 100, 10¹ = 10, 10⁰ = 1, 10⁻¹ = 0.1 = 1/10, 10⁻² = 0.01 = 1/100, 10⁻³ = 0.001 = 1/1000. Positive exponents count zeros after the 1; negative exponents count decimal places.",
  selfExplanation: {
    prompt: "Why does 10⁻³ = 0.001 and not -1,000?",
    choices: [
      "Because the negative exponent signals a reciprocal: 10⁻³ = 1/10³ = 1/1000 = 0.001 - a small positive decimal",
      "Because you move the negative sign in front",
      "Because a negative exponent moves the decimal point right instead of left",
    ],
    answer: "Because the negative exponent signals a reciprocal: 10⁻³ = 1/10³ = 1/1000 = 0.001 - a small positive decimal",
  },
  paired: "Give 10⁴ and 10⁻¹ each as a decimal and (for 10⁻¹) as a fraction -> 10⁴ = 10,000; 10⁻¹ = 0.1 = 1/10.",
  faded:
    "\"10⁻⁴ = 1/______ = ______\" -> 10,000 (i.e. 1/10⁴); 0.0001",
};

export const G9U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 10⁵ in standard form.",
    answer: "100,000", accept: ["100000"],
    hints: [
      "How many zeros follow the 1 in 10³? In 10⁴?",
      "Each extra exponent adds one zero.",
      "Five zeros: 100,000.",
    ],
    wrongFeedback:
      "Positive exponent counts the zeros after the 1: 10⁵ has five zeros. Count on the ladder: 10, 100, 1,000, 10,000, 100,000.",
  },
  {
    n: 2, type: "short",
    question: "Write 10⁻³ as (a) a decimal and (b) a fraction.",
    answer: "(a) 0.001 (b) 1/1000", accept: ["0.001; 1/1000", "0.001 and 1/1000"],
    hints: [
      "Apply the negative exponent law first: 10⁻³ = 1 over what?",
      "1/10³ = 1/1000.",
      "One thousandth written as a decimal is 0.001.",
    ],
    wrongFeedback:
      "10⁻³ = 1/10³ = 1/1000, and 1/1000 is one thousandth = 0.001. The exponent -3 counts three decimal places.",
  },
  {
    n: 3, type: "mc",
    question: "10⁴ equals:",
    choices: ["40", "400", "1,000", "10,000"], answer: "10,000",
    hints: [
      "Is 10⁴ ten times 4, or ten multiplied by itself?",
      "Expand: 10 × 10 × 10 × 10.",
      "Four factors of 10 give four zeros: 10,000.",
    ],
    wrongFeedback:
      "A multiplies 10 × 4 - the exponent is a count of factors, not a multiplier: 10 × 10 × 10 × 10 = 10,000 (four zeros).",
  },
  {
    n: 4, type: "short",
    question: "Write 700,000 as a single digit × a power of 10.",
    answer: "7 × 10⁵", accept: ["7 x 10^5", "7 × 10^5"],
    hints: [
      "Split 700,000 into a digit × a round number.",
      "7 × 100,000 - now name 100,000 as a power.",
      "100,000 has five zeros: 10⁵.",
    ],
    wrongFeedback:
      "Peel off the digit: 700,000 = 7 × 100,000, and 100,000 = 10⁵ (five zeros).",
  },
  {
    n: 5, type: "short",
    question: "A human hair is about 10⁻⁴ m thick. Express 10⁻⁴ m as a decimal number of metres.",
    answer: "0.0001 m", accept: ["0.0001"],
    hints: [
      "Where does 10⁻⁴ sit on the ladder - above or below 1?",
      "10⁻⁴ = 1/10,000.",
      "One ten-thousandth of a metre is 0.0001 m.",
    ],
    wrongFeedback:
      "Use the ladder: 10⁻⁴ = 1/10,000 = 0.0001. A hair's width is about a tenth of a millimetre - the two must agree.",
  },
  {
    n: 6, type: "short",
    question: "Write 0.04 as a single digit × a power of 10.",
    answer: "4 × 10⁻²", accept: ["4 x 10^-2", "4 × 10^-2"],
    hints: [
      "0.04 = 4 × (what decimal)?",
      "4 × 0.01, and 0.01 is which power of 10?",
      "Hundredths are two steps down: 10⁻².",
    ],
    wrongFeedback:
      "0.04 = 4 × 0.01, and 0.01 = 10⁻². The 4 sits in the hundredths place - two steps right of the decimal point.",
  },
  {
    n: 7, type: "mc",
    question: "Which is the greatest?",
    choices: ["10⁻²", "10⁰", "10²", "10⁻⁵"], answer: "10²",
    hints: [
      "Convert each option to standard form before comparing.",
      "0.01, 1, 100, 0.00001.",
      "The only value above 1 with two zeros is the greatest.",
    ],
    wrongFeedback:
      "Convert all four: 0.01, 1, 100, 0.00001. Bigger exponent on base 10 = bigger number; negative exponents are all below 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev says: \"10⁻⁵ = -100,000, because the exponent is negative so the answer is negative, and 10⁵ = 100,000.\" Find Dev's two mistakes and give the correct value.",
    answer: "10⁻⁵ = 0.00001", accept: ["10^-5 = 0.00001", "10⁻⁵ = 1/100,000 = 0.00001", "Mistake 1: a negative exponent means reciprocal, not a negative result. Mistake 2: the value is the reciprocal of 100,000, not 100,000 itself. 10⁻⁵ = 1/100,000 = 0.00001"],
    hints: [
      "Check Dev against the ladder: what is the rung five steps below 10⁰?",
      "Rungs: 1, 0.1, 0.01, 0.001, 0.0001, 0.00001 - no negatives appear.",
      "10⁻⁵ = 1/10⁵ = 0.00001; two separate slips (sign, and size) to name.",
    ],
    wrongFeedback:
      "Dev got 10⁵ right and then attached a minus sign to it. The negative exponent instructs you to FLIP: 1/10⁵. Powers of a positive base are always positive - check the ladder.",
  },
  {
    n: 9, type: "short",
    question: "Between which two consecutive powers of 10 does 47,500 lie?",
    answer: "Between 10⁴ (= 10,000) and 10⁵ (= 100,000)", accept: ["10⁴ and 10⁵", "10^4 and 10^5", "Between 10^4 and 10^5"],
    hints: [
      "Which power of 10 is just below 47,500? Just above?",
      "47,500 sits in the ten-thousands: between 10,000 and 100,000.",
      "Those are 10⁴ and 10⁵.",
    ],
    wrongFeedback:
      "Find the powers bracketing the number: 10,000 ≤ 47,500 < 100,000. The exponent of the lower bracket is the count of digits minus one (5 digits -> 10⁴).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write 5,203 in expanded form using powers of 10.",
    answer: "5 × 10³ + 2 × 10² + 0 × 10¹ + 3 × 10⁰", accept: ["5 x 10^3 + 2 x 10^2 + 0 x 10^1 + 3 x 10^0", "5 × 10³ + 2 × 10² + 3 × 10⁰"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "5,203",
      showExpanded: true,
      caption:
        "5,203 in the place-value chart: 5 in the thousands place, 2 in the hundreds, 0 in the tens, 3 in the ones — the expanded strip shows what each digit is worth. Your job is to name each place as a power of 10 and write the four terms.",
    },
    hints: [
      "Name each digit's place, left to right.",
      "5 -> thousands (10³), 2 -> hundreds (10²), 0 -> tens (10¹), 3 -> ones (10⁰).",
      "Multiply each digit by its power and add: four terms.",
    ],
    wrongFeedback:
      "One term per place, in order: thousands 10³, hundreds 10², tens 10¹, ones 10⁰. A missing or shifted exponent breaks a place - 2 × 10² must be worth 200.",
  },
];
