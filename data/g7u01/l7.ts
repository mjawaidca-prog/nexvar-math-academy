// Lesson G7U01 L7 - transcribed from curriculum/content/G7U01-L7-ordering-rational-numbers.md
import type { PracticeItem } from "../u04";

export const G7U01L7_GOAL =
  "I can order any mix of positive fractions, decimals (to thousandths) and whole numbers by choosing a strategy - benchmarks, place value, or converting everything to one form - and I can defend my order.";

export const G7U01L7_VOCAB = [
  { term: "Benchmark", def: "a familiar landing point used for comparison: 0, 1/2 and 1 are the benchmarks for numbers between 0 and 1." },
  { term: "Place value", def: "the value of a digit by its position: in 0.405 the 4 is 4 tenths, the 0 is 0 hundredths, the 5 is 5 thousandths." },
  { term: "Thousandths", def: "the third place after the decimal point: 0.001 is one thousandth." },
  { term: "Equivalent form", def: "the same number written differently: 3/5 and 0.6 are equivalent forms of one number." },
];

export const G7U01L7_TEACHING = {
  workedExample:
    "Sort 0.35, 4/9, 0.52 and 5/6 into zones: below 1/2, between 1/2 and 1. Step 1: The benchmark 1/2 = 0.5 splits the line. 0.35 < 0.5: zone 1. 4/9: half of 9 is 4.5, and 4 < 4.5, so 4/9 < 1/2: zone 1. Step 2: 0.52 > 0.5: zone 2. 5/6: half of 6 is 3, and 5 > 3, so 5/6 > 1/2: zone 2. Step 3: Inside zone 1, refine: 4/9 = 0.444..., which is more than 0.35. Zone 1 order: 0.35 < 4/9. Zone 2: 5/6 is about 0.833 > 0.52. Say it plainly: benchmarks do the rough sorting for free. Only numbers in the same zone need exact comparison work.",
  selfExplanation: {
    prompt: "4/9 is less than 1/2 because...",
    choices: [
      "9 is an odd denominator",
      "Doubling the numerator gives 8, which is less than the denominator 9 - so 4/9 has not reached half of the whole",
    ],
    answer: "Doubling the numerator gives 8, which is less than the denominator 9 - so 4/9 has not reached half of the whole",
  },
  paired: "Which zone does 7/12 live in, and why? -> Between 1/2 and 1 - half of 12 is 6, and 7 > 6.",
  faded:
    "\"0.48, 3/7, 0.61: zones are below-1/2, below-1/2 (3/7: half of 7 is 3.5, 3 < 3.5), above-1/2. So the largest is ___\" -> 0.61",
};

export const G7U01L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Order from least to greatest: 0.45, 0.405, 0.5.",
    answer: "0.405 < 0.45 < 0.5", accept: ["0.405, 0.45, 0.5"],
    hints: [
      "Which two are close enough to be a trap?",
      "Pad all three to thousandths on the place-value chart: 0.450, 0.405, 0.500.",
      "Reading the padded forms: 405 < 450 < 500 thousandths.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Which is greater: 3/5 or 0.58? Show the conversion that decides it.",
    answer: "3/5", accept: ["3/5 - because 3/5 = 0.6, and 0.6 > 0.58"],
    hints: [
      "Mixed forms fight unfairly - convert one. Which conversion is quickest?",
      "Fifths to tenths: 3/5 = 6/10.",
      "3/5 = 0.60, which beats 0.58 by 2 hundredths.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number lies between 0.6 and 2/3?",
    choices: ["0.59", "0.64", "0.71", "0.55"], answer: "0.64",
    hints: [
      "What is 2/3 as a decimal, roughly?",
      "2/3 = 0.666... The window is (0.6, 0.667) - test each option against both ends.",
      "0.59 and 0.55 are below 0.6; 0.71 is above 0.667; only 0.64 fits inside.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 7/10, 0.68, 3/4.",
    answer: "0.68 < 7/10 < 3/4", accept: ["0.68, 7/10, 3/4"],
    hints: [
      "Convert the two fractions to decimals first.",
      "7/10 = 0.70 and 3/4 = 0.75 - now all three are decimals; pad and compare.",
      "0.680 < 0.700 < 0.750.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Three sprinters run 100 m in 12.405 s, 12.45 s and 12.5 s. List them fastest to slowest. (In a race, the SMALLEST time wins.)",
    answer: "12.405 s, 12.45 s, 12.5 s", accept: ["12.405 < 12.45 < 12.5", "12.405, 12.45, 12.5"],
    hints: [
      "\"Fastest\" means least or greatest time?",
      "Pad to thousandths: 12.405, 12.450, 12.500 - now read the order.",
      "12.405 < 12.450 < 12.500, so fastest to slowest is 12.405, 12.45, 12.5.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Is 5/9 closer to the benchmark 1/2 or to the benchmark 1? Justify with a decimal.",
    answer: "1/2", accept: ["Closer to 1/2 - 5/9 = 0.555..., which is about 0.056 above 0.5 but about 0.444 below 1"],
    hints: [
      "Convert 5/9 to a decimal (ninths pattern).",
      "Measure both distances on the number line: to 0.5 and to 1.",
      "0.555... sits just right of 0.5 - distance about 0.056 - versus about 0.444 to 1. Much closer to 1/2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: 2, 1 3/4, 2.25, 1.9.",
    answer: "1 3/4 < 1.9 < 2 < 2.25", accept: ["1 3/4, 1.9, 2, 2.25", "1.75 < 1.9 < 2 < 2.25"],
    hints: [
      "Only one number is in disguise - convert 1 3/4 to a decimal.",
      "1 3/4 = 1.75. Everything is now a decimal or whole number; the benchmark 2 splits the list.",
      "Below 2: 1.75, 1.9. Above/at: 2, 2.25. Full order: 1 3/4, 1.9, 2, 2.25.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar says: \"0.875 is greater than 0.9, because 875 is greater than 9.\" Find Omar's mistake and state the correct comparison.",
    answer: "0.9 is greater", accept: ["Omar compared the numbers as if the decimal parts were whole numbers. Decimals compare place by place from the left: 0.9 has 9 tenths while 0.875 has only 8 tenths, so 0.9 is greater. Padding proves it: 0.9 = 0.900 > 0.875.", "0.9 > 0.875"],
    hints: [
      "Cover the digits after the tenths place in both numbers. What is left, and which is bigger?",
      "Tenths decide first: 9 tenths vs 8 tenths. The rest only matters if the tenths tie.",
      "0.900 > 0.875. Omar's \"875 > 9\" compares thousandths-counts as whole numbers - the place values are different, so the comparison is invalid.",
    ],
    wrongFeedback:
      "Decimal digits are not whole numbers - they are tenths, hundredths, thousandths. Compare place by place starting from the left, or pad both numbers to thousandths first: 0.900 vs 0.875 settles it.",
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: 11/12, 0.92, 1.05.",
    answer: "11/12 < 0.92 < 1.05", accept: ["11/12, 0.92, 1.05"],
    hints: [
      "Which number needs converting, and is its decimal terminating or repeating?",
      "11/12: divide - 0.91666..., so about 0.917 to thousandths.",
      "0.917 < 0.920 < 1.05. The repeating decimal is the smallest - just barely.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from greatest to least: 5/6, 0.8, 0.85, 7/9.",
    answer: "0.85 > 5/6 > 0.8 > 7/9", accept: ["0.85, 5/6, 0.8, 7/9"],
    hints: [
      "Two fractions to convert. Use the families: sixths and ninths.",
      "5/6 = 0.833... and 7/9 = 0.777... Now four decimals: 0.833..., 0.800, 0.850, 0.777...",
      "Greatest first: 0.85 (0.850) > 5/6 (0.833...) > 0.8 (0.800) > 7/9 (0.777...).",
    ],
  },
];
