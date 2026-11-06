// Lesson U10 L2 - transcribed from curriculum/content/U10-L2-expressing-relative-frequency.md
import type { PracticeItem } from "../u04";
import type { U10LessonData } from "./index";

export const U10L2_GOAL =
  "I can express the same relative frequency three ways - as a fraction, a decimal, and a percent - and convert between them without changing the value: 7/20 = 0.35 = 35%.";

export const U10L2_VOCAB = [
  { term: "Percent", def: "a number out of 100. 35% means 35 out of 100, written with the % sign." },
  { term: "Convert", def: "to change the form of a number without changing its value, like rewriting 7/20 as 0.35." },
  { term: "Equivalent", def: "equal in value, different in appearance: 7/20, 0.35, and 35% are equivalent." },
  { term: "Hundredth", def: "one hundredth, 1/100 = 0.01. Percents count hundredths: 35% is 35 hundredths." },
];

export const U10L2_TEACHING: U10LessonData["teaching"] = {
  workedExample:
    "In a target game, an outcome happened 7 times in 20 trials. Its relative frequency is 7/20. Step 1: Rewrite out of 100. 20 x 5 = 100, so multiply both numbers by 5: 7/20 = 35/100. Step 2: As a decimal, 35 hundredths is 0.35 (3 tenths and 5 hundredths on the place-value chart). Step 3: As a percent, 35 out of 100 is 35%. One value, three forms: 7/20 = 0.35 = 35%. On a 100-grid, 35 of the 100 squares are shaded - the same share every time.",
  selfExplanation: {
    prompt: "7/20 and 35% are equivalent because...",
    choices: [
      "7/20 = 35/100, and a percent is just a count out of 100",
      "7 + 20 = 27, which is close to 35",
      "Because 7/20 rounds to about 1/3, and 1/3 is about 35%",
    ],
    answer: "7/20 = 35/100, and a percent is just a count out of 100",
  },
  paired: "Write 3/5 as a decimal and a percent. -> 3/5 = 6/10 = 0.6 = 60%",
  faded:
    "\"9/25: multiply both numbers by 4 -> ___/100, so 9/25 = ___%.\" -> 36/100; 36%",
  visuals: {
      workedExample: {"kind": "array", "layout": "grid", "rows": 10, "cols": 10, "cell": "tile", "filledCells": 35, "caption": "The worked example's share on a 100-grid: 35 of the 100 squares are filled — the same share every time. 7/20 rewrites out of 100 as 35/100 (multiply top and bottom by 5); 35 hundredths is the decimal 0.35; and 35 out of 100 is 35%. One value, three forms: 7/20 = 0.35 = 35%."},
      paired: {"kind": "fraction", "bars": [{"label": "3/5", "parts": 5, "shaded": 3, "tone": "a"}], "caption": "The paired share as a bar: 3/5 — 3 of the bar's 5 equal parts are shaded. Fifths convert cleanly through tenths: 3/5 = 6/10, and 6 tenths is the decimal 0.6, which is 60 hundredths — 60%. The shaded share never changes; only its name does."},
  },
};

export const U10L2_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "fraction", "bars": [{"label": "1/4", "parts": 4, "shaded": 1, "tone": "a"}], "caption": "The share 1/4 as a bar: 1 of 4 equal parts shaded. Your two conversions both pass through hundredths — how many hundredths is one quarter? Rewrite the fraction out of 100 first, then read the decimal and the percent off the hundredths. Neither conversion is printed here; the bar shows only the fraction you were given."},
    n: 1, type: "short",
    question: "Write 1/4 as a decimal and as a percent.",
    answer: "0.25 and 25%", accept: ["0.25, 25%", "25% and 0.25"],
    hints: [
      "How many hundredths is 1/4? Use a denominator of 100.",
      "Multiply both numbers by 25: 1/4 = 25/100.",
      "25 hundredths = 0.25 = 25%.",
    ],
    wrongFeedback:
      "1/4 = 25/100: as a decimal that is 0.25, and the out-of-100 form is the percent, 25%.",
  },
  {
    visual: {"kind": "fraction", "bars": [{"label": "9/10", "parts": 10, "shaded": 9, "tone": "a"}], "caption": "The target game's share as a bar: 9 of 10 equal parts shaded (9 hits in 10 shots). Tenths are one step from hundredths — scale the bar's share up to hundredths in your head, then name the same share as a decimal and as a percent."},
    n: 2, type: "short",
    question: "In a target game, a player hit the target 9 times out of 10 shots. Write the relative frequency as a fraction, a decimal, and a percent.",
    answer: "9/10 = 0.9 = 90%", accept: ["0.9 and 90%", "9/10, 0.9, 90%"],
    hints: [
      "Start with the fraction: hits over total shots.",
      "9/10 is 90/100 in hundredths - what decimal and percent count 90 hundredths?",
      "9/10 = 0.9 = 90%.",
    ],
    wrongFeedback:
      "9 hits out of 10 shots is 9/10 = 0.9, and 0.9 out of 1 is 90 out of 100 - 90%.",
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
    visual: {"kind": "array", "layout": "grid", "rows": 5, "cols": 10, "cell": "tile", "filledCells": 11, "caption": "Gold's share on a 50-grid: 11 of the 50 squares filled (11 gold landings in 50 spins — a denominator of 50 is too large for a fraction bar, so the grid carries it). A percent counts out of 100, not 50: double BOTH numbers of the share — 11/50 is how many fiftieths, and the same share out of 100 is your percent."},
    n: 4, type: "short",
    question: "A spinner was spun 50 times and landed on gold 11 times. What percent of the spins landed on gold?",
    answer: "22%", accept: ["22", "22 percent"],
    hints: [
      "First write the relative frequency as a fraction.",
      "11/50 - rewrite out of 100 by multiplying both numbers by 2.",
      "11/50 = 22/100 = 22%.",
    ],
    wrongFeedback:
      "11% means 11 out of 100. Gold's count is 11 out of 50 spins - a much bigger share than 11 out of 100. Rewrite out of 100 first: 11/50 = 22/100 = 22%.",
  },
  {
    visual: {"kind": "fraction", "bars": [{"label": "16/20", "parts": 20, "shaded": 16, "tone": "a"}], "caption": "Maya's free throws as a bar: 16 of 20 equal parts shaded. The percent counts hundredths, so rewrite the share out of 100 — multiply top and bottom by the same number (20 × 5 = 100) — or simplify to fifths first and then scale. The shaded share is the value; the percent is its new name."},
    n: 5, type: "short",
    question: "Maya made 16 of her 20 free throws. What percent of her free throws did she make?",
    answer: "80%", accept: ["80"],
    hints: [
      "Build the fraction first: makes over attempts.",
      "16/20 - rewrite out of 100 (multiply both by 5) or simplify to 4/5 and then to hundredths.",
      "16/20 = 80/100 = 80%.",
    ],
    wrongFeedback:
      "16/20 = 4/5 = 80/100, so Maya made 80% of her free throws. Percent means out of 100 - scale the fraction up instead of stopping at the count.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 10, "cols": 10, "cell": "tile", "filledCells": 45, "caption": "45% drawn literally: 45 of the 100 squares filled — a percent IS a count out of 100. Your two conversions read off this grid: as a decimal, 45 hundredths in place value; as a fraction, 45/100, simplified by dividing top and bottom by the same number. Neither form is printed here beyond the grid itself."},
    n: 6, type: "short",
    question: "Write 45% as a fraction in simplest form and as a decimal.",
    answer: "9/20 and 0.45", accept: ["0.45 and 9/20", "9/20; 0.45"],
    hints: [
      "A percent is a count out of which number? Start with that fraction.",
      "45% = 45/100. Divide both numbers by 5; for the decimal, read 45 hundredths in place value.",
      "45/100 = 9/20; 0.45.",
    ],
    wrongFeedback:
      "45% means 45/100, which simplifies by 5 to 9/20; as a decimal, 45/100 = 0.45.",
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
    wrongFeedback:
      "Only one set agrees in all three forms: 2/5 = 0.4 = 40%. Each other set hides one impostor - a value that matches in one form but not the others (0.34 is not 3/4, 0.8 is not 1/8).",
  },
  {
    visual: {"kind": "fraction", "bars": [{"label": "3/20", "parts": 20, "shaded": 3, "tone": "a"}], "caption": "Ben's fraction drawn honestly: 3 of 20 equal parts shaded. Compare the shaded share with a quarter of the bar — is 3/20 more or less than 25%? Ben read the DENOMINATOR as the answer (0.20, 20%). Convert the value instead: rewrite 3/20 out of 100 (multiply both numbers by 5), then read the decimal and percent off the hundredths."},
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
    visual: {"kind": "array", "layout": "grid", "rows": 5, "cols": 6, "cell": "tile", "filledCells": 21, "caption": "The rainy days as a grid: 21 of 30 squares filled (21 rainy days in 30 — too many parts for a fraction bar, so the grid carries the share). Simplify the share first — 21/30 reduces to tenths — and tenths read straight into hundredths for the percent. The filled share is the value you were given; the percent is your conversion."},
    n: 9, type: "short",
    question: "In one month it rained on 21 of 30 days. On what percent of the days did it rain?",
    answer: "70%", accept: ["70"],
    hints: [
      "Write the fraction of rainy days first.",
      "21/30 simplifies to 7/10 - and tenths are easy to read as hundredths: 7/10 = 70/100.",
      "70%.",
    ],
    wrongFeedback:
      "21/30 = 7/10 = 70/100, so it rained on 70% of the days.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 5, "cols": 8, "cell": "tile", "filledCells": 24, "caption": "The experiment's share on a grid: 24 of 40 squares filled. The full conversion chain starts by simplifying — divide top and bottom by their largest common factor — and the simplified share (fifths) converts cleanly through tenths to the decimal and the percent. All three forms must name THIS shaded share, no other."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - full conversion chain",
    question: "In an experiment, an outcome happened 24 times in 40 trials. Write its relative frequency as a fraction in simplest form, as a decimal, and as a percent.",
    answer: "3/5 = 0.6 = 60%", accept: ["24/40 = 3/5 = 0.6 = 60%", "3/5, 0.6, 60%"],
    hints: [
      "Build the fraction, then simplify it before converting.",
      "24/40 - divide top and bottom by 8 -> 3/5. Fifths convert cleanly: 3/5 = 6/10.",
      "6/10 = 0.6 = 60%. All three forms must name the same share.",
    ],
    wrongFeedback:
      "24 out of 40 is 24/40 = 3/5 in simplest form; 3/5 = 0.6 as a decimal and 60% as a percent. All three forms must name the same share - the chain is not done until all three are written.",
  },
];
