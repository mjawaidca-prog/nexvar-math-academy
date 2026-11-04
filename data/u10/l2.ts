// Lesson U10 L2 - transcribed from curriculum/content/U10-L2-expressing-relative-frequency.md
import type { PracticeItem } from "../u04";

export const U10L2_GOAL =
  "I can express the same relative frequency three ways - as a fraction, a decimal, and a percent - and convert between them without changing the value: 7/20 = 0.35 = 35%.";

export const U10L2_VOCAB = [
  { term: "Percent", def: "a number out of 100. 35% means 35 out of 100, written with the % sign." },
  { term: "Convert", def: "to change the form of a number without changing its value, like rewriting 7/20 as 0.35." },
  { term: "Equivalent", def: "equal in value, different in appearance: 7/20, 0.35, and 35% are equivalent." },
  { term: "Hundredth", def: "one hundredth, 1/100 = 0.01. Percents count hundredths: 35% is 35 hundredths." },
];

export const U10L2_TEACHING = {
  workedExample:
    "In a target game, an outcome happened 7 times in 20 trials. Its relative frequency is 7/20. Step 1: Rewrite out of 100. 20 x 5 = 100, so multiply both numbers by 5: 7/20 = 35/100. Step 2: As a decimal, 35 hundredths is 0.35 (3 tenths and 5 hundredths on the place-value chart). Step 3: As a percent, 35 out of 100 is 35%. One value, three forms: 7/20 = 0.35 = 35%. On a 100-grid, 35 of the 100 squares are shaded - the same share every time.",
  selfExplanation: {
    prompt: "7/20 and 35% are equivalent because...",
    choices: [
      "7/20 = 35/100, and a percent is just a count out of 100",
      "7 + 20 = 27, which is close to 35",
    ],
    answer: "7/20 = 35/100, and a percent is just a count out of 100",
  },
  paired: "Write 3/5 as a decimal and a percent. -> 3/5 = 6/10 = 0.6 = 60%",
  faded:
    "\"9/25: multiply both numbers by 4 -> ___/100, so 9/25 = ___%.\" -> 36/100; 36%",
};

export const U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 1/4 as a decimal and as a percent.",
    answer: "0.25 and 25%", accept: ["0.25, 25%", "25% and 0.25"],
    hints: [
      "How many hundredths is 1/4? Use a denominator of 100.",
      "Multiply both numbers by 25: 1/4 = 25/100.",
      "25 hundredths = 0.25 = 25%.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In a target game, a player hit the target 9 times out of 10 shots. Write the relative frequency as a fraction, a decimal, and a percent.",
    answer: "9/10 = 0.9 = 90%", accept: ["0.9 and 90%", "9/10, 0.9, 90%"],
    hints: [
      "Start with the fraction: hits over total shots.",
      "9/10 is 90/100 in hundredths - what decimal and percent count 90 hundredths?",
      "9/10 = 0.9 = 90%.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "0.6 written as a percent is:",
    choices: ["6%", "0.6%", "60%", "600%"],
    answer: "60%",
    hints: [
      "0.6 is how many tenths - and how many hundredths?",
      "0.6 = 6 tenths = 60 hundredths. A percent counts hundredths.",
      "60 hundredths = 60%.",
    ],
    wrongFeedback:
      "0.6 is 6 tenths, which is 60 hundredths - so 60%, not 6%. Count the hundredths, and the percent names itself.",
  },
  {
    n: 4, type: "short",
    question: "A spinner was spun 50 times and landed on gold 11 times. What percent of the spins landed on gold?",
    answer: "22%", accept: ["22", "22 percent"],
    hints: [
      "First write the relative frequency as a fraction.",
      "11/50 - rewrite out of 100 by multiplying both numbers by 2.",
      "11/50 = 22/100 = 22%.",
    ],
    wrongFeedback:
      "13% means 13 out of 100. A count out of 50 (or 25) is a much bigger share than the same count out of 100. Rewrite out of 100 first.",
  },
  {
    n: 5, type: "short",
    question: "Maya made 16 of her 20 free throws. What percent of her free throws did she make?",
    answer: "80%", accept: ["80"],
    hints: [
      "Build the fraction first: makes over attempts.",
      "16/20 - rewrite out of 100 (multiply both by 5) or simplify to 4/5 and then to hundredths.",
      "16/20 = 80/100 = 80%.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Write 45% as a fraction in simplest form and as a decimal.",
    answer: "9/20 and 0.45", accept: ["0.45 and 9/20", "9/20; 0.45"],
    hints: [
      "A percent is a count out of which number? Start with that fraction.",
      "45% = 45/100. Divide both numbers by 5; for the decimal, read 45 hundredths in place value.",
      "45/100 = 9/20; 0.45.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which three values are all equivalent?",
    choices: [
      "3/4, 0.34, 34%",
      "2/5, 0.4, 40%",
      "1/8, 0.8, 80%",
      "7/10, 0.07, 7%",
    ],
    answer: "2/5, 0.4, 40%",
    hints: [
      "Test the first option: is 0.34 the decimal for 3/4?",
      "2/5 = 4/10 = 0.4, and 0.4 is 40 hundredths = 40%. Check that each other option has one imposter.",
      "Only the second option has all three forms of the same value.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says: \"3/20 = 0.20, so it is 20%.\" Find his mistake and write the correct decimal and percent.",
    answer: "0.15 and 15%", accept: ["15% and 0.15", "3/20 = 0.15 = 15%", "0.15; 15%"],
    hints: [
      "Check with the 100-grid: how many hundredths is 3/20 really? Is it more or less than 1/4 (25%)?",
      "Multiply both numbers by 5 to write the fraction out of 100: 3/20 = 15/100.",
      "15 hundredths = 0.15 = 15%, not 20%.",
    ],
    wrongFeedback:
      "0.20 names twenty hundredths, but 3/20 is fifteen hundredths. Convert the value: rewrite the fraction out of 100 first (3/20 = 15/100), then read the decimal and percent off the hundredths.",
  },
  {
    n: 9, type: "short",
    question: "In one month it rained on 21 of 30 days. On what percent of the days did it rain?",
    answer: "70%", accept: ["70"],
    hints: [
      "Write the fraction of rainy days first.",
      "21/30 simplifies to 7/10 - and tenths are easy to read as hundredths: 7/10 = 70/100.",
      "70%.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full conversion chain",
    question: "In an experiment, an outcome happened 24 times in 40 trials. Write its relative frequency as a fraction in simplest form, as a decimal, and as a percent.",
    answer: "3/5 = 0.6 = 60%", accept: ["24/40 = 3/5 = 0.6 = 60%", "0.6 and 60%", "3/5, 0.6, 60%"],
    hints: [
      "Build the fraction, then simplify it before converting.",
      "24/40 - divide top and bottom by 8 -> 3/5. Fifths convert cleanly: 3/5 = 6/10.",
      "6/10 = 0.6 = 60%. All three forms must name the same share.",
    ],
  },
];
