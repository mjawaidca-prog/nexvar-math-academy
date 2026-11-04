// Lesson U05 L6 - transcribed from curriculum/content/U05-L6-percent-of-a-number.md
import type { PracticeItem } from "../u04";

export const U05L6_GOAL =
  "I can find a percent of a number by setting up a proportion out of 100 - like 25/100 = n/80 - and solving it by scaling, and I can check my answer with 10% chunks on a hundred grid.";

export const U05L6_VOCAB = [
  { term: "Percent", def: "a ratio that compares a number to 100; 25% means 25 out of 100, written 25/100." },
  { term: "Hundred grid", def: "a 10 x 10 square of 100 small squares used to model percents." },
  { term: "Benchmark percent", def: "an easy percent to build from: 10%, 25%, 50%, 75%." },
];

export const U05L6_TEACHING = {
  workedExample:
    "Find 20% of 50. Step 1: Percent means 'out of 100.' Write the percent as a ratio: 20/100. Step 2: Set up the proportion - percent ratio equals part over whole: 20/100 = n/50. Step 3: Scale: 100 -> 50 is / 2, so 20 / 2 = 10. n = 10. 20% of 50 is 10. Hundred grid check: 50 is half of 100, and 10 is half of 20 - the shaded part of the grid matches the proportion. On the double number line, 0 -> 100 (percent) aligns with 0 -> 50 (the number); the mark at 20% sits above 10. Every 'percent of a number' question is a proportion with one denominator already known - 100.",
  selfExplanation: {
    prompt: "Percent means...",
    choices: [
      "Out of 100",
      "Out of 10",
    ],
    answer: "Out of 100",
  },
  paired: "Find 50% of 60 -> 30",
  faded:
    "\"10% of 90: 10/100 = n/90, and 100 -> 90 is / 10 x 9, so n = ___\" -> 9",
};

export const U05L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find 50% of 84.",
    answer: "42", accept: ["42"],
    hints: [
      "50% is which benchmark - what fraction of the whole is it?",
      "On the hundred grid, 50% shades half; halve 84.",
      "84 / 2 = 42.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find 10% of 130.",
    answer: "13",
    hints: [
      "10% is one slice out of how many equal slices?",
      "Divide 130 into 10 equal chunks (the grid's columns).",
      "130 / 10 = 13.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "25% of 200 is:",
    choices: ["25", "50", "75", "100"], answer: "50",
    hints: [
      "25% is a quarter - of what whole?",
      "Set up 25/100 = n/200, or shade a quarter of the grid scaled to 200.",
      "200 / 4 = 50.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Find 20% of 45.",
    answer: "9",
    hints: [
      "Build from 10%: what is 10% of 45?",
      "10% of 45 = 4.5; 20% is two chunks.",
      "2 x 4.5 = 9.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A video game costs $60. It is on sale with 30% off. How many DOLLARS is the discount?",
    answer: "$18", accept: ["18", "$18 discount"],
    hints: [
      "The discount is 30% OF the price - of which number?",
      "10% of $60 = $6 (one grid chunk); the discount is three chunks.",
      "3 x 6 = $18 discount.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Find 75% of 24.",
    answer: "18",
    hints: [
      "75% = 50% + 25%. Find each benchmark of 24.",
      "50% of 24 = 12; 25% of 24 = 6.",
      "12 + 6 = 18.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Set up a proportion and solve it: find 35% of 60.",
    answer: "21", accept: ["n = 21", "35/100 = n/60, so n = 21"],
    hints: [
      "The percent ratio has what denominator - always?",
      "Write 35/100 = n/60, then find the scale factor from 100 to 60 (/ 5, then x 3 - or simplify 35/100 to 7/20 first).",
      "35/100 = 7/20, and 7/20 of 60 = 21. Check: 10% of 60 = 6, 30% = 18, 5% = 3, 18 + 3 = 21.",
    ],
    wrongFeedback:
      "Percent OF a number - your proportion needs the whole under the unknown part: 35/100 = n/60. A percent with no whole has no answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar says: \"20% of 80 is 4, because 80 / 20 = 4.\" Find Omar's mistake and give the correct answer.",
    answer: "16", accept: ["20% of 80 = 16", "n = 16"],
    hints: [
      "Should 20% of 80 be a small slice like 4, or about a fifth of 80? Picture the hundred grid scaled to 80.",
      "Find 10% of 80 first - that is the chunk every percent here is built from.",
      "10% of 80 = 8; 20% is two chunks: 16.",
    ],
    wrongFeedback:
      "The percent is not a divisor - 20% means 20 out of every 100. Find 10% first (8), then build: 20% of 80 is 16.",
  },
  {
    n: 9, type: "short",
    question: "A school has 40 students in Grade 6. 65% of them ride the bus. How many students ride the bus?",
    answer: "26 students", accept: ["26"],
    hints: [
      "Build 65% from chunks: 50% + 10% + 5%, or 6 chunks of 10% plus half a chunk.",
      "10% of 40 = 4; 60% = 24; 5% = 2.",
      "24 + 2 = 26 students.",
    ],
    wrongFeedback:
      "65% is a ratio out of 100, not a count. Of these 40 students, 65% means 65 out of every 100 - scaled to 40 students, that is 26.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - percent via proportion",
    question: "Find 45% of 120. Show the proportion you used.",
    answer: "54", accept: ["n = 54", "45/100 = n/120, so n = 54"],
    hints: [
      "Write the percent as a ratio over 100, and the unknown part over the whole 120.",
      "Simplify first if it helps: 45/100 = 9/20; scale 20 -> 120 by x 6.",
      "9 x 6 = 54. Check by chunks: 10% of 120 = 12; 40% = 48; 5% = 6; 48 + 6 = 54.",
    ],
    wrongFeedback:
      "For a percent under 100%, the part must be SMALLER than the whole. If your answer is bigger than the number you started with, the scaling went the wrong way.",
  },
];
