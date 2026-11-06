// Lesson G5U07 L2 - transcribed from curriculum/content/G5U07-ratios.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U07L2_GOAL =
  "I can write the same part-whole relationship four ways - as a ratio, a fraction, a decimal, and a percent - and move from any one form to the others.";

export const G5U07L2_VOCAB = [
  { term: "Percent", def: "a part-whole ratio that compares a quantity to 100, written with the % sign: 75% means 75 out of 100." },
  { term: "Part-whole relationship", def: "how one part compares to the whole it belongs to (3 of 4 equal parts)." },
  { term: "Decimal form", def: "the same relationship written as a decimal number (3/4 written as 0.75)." },
  { term: "\"Out of\"", def: "the words that name a part-whole count: \"3 out of 4\" means the part is 3 and the whole is 4." },
];

export const G5U07L2_TEACHING = {
  workedExample:
    "In a class survey, 3 out of 4 students chose soccer. Step 1: Ratio (part-to-whole, from L1): 3 : 4. Step 2: Fraction: the part over the whole: 3/4. Step 3: Decimal: 3/4 means 3 / 4, and on the number line 3/4 sits at 0.75 (three quarters of the way from 0 to 1). Bar model, in words: a bar split into 4 equal parts, 3 shaded - the shaded part is 3 : 4, 3/4, and 0.75 of the bar, all at once. Ratio table, in words: part = 3, whole = 4. Say it plainly: the part and the whole never change - only the writing changes. Percent renames the same part and whole out of 100, so 3 out of 4 becomes 75 out of 100.",
  selfExplanation: {
    prompt: "Why is the decimal for 3 out of 4 equal to 0.75 and not 0.34?",
    choices: [
      "Because the decimal must name the same amount of the whole: 3/4 of one whole is 0.75; 0.34 would be a different, smaller amount",
      "Because decimals always put the bigger digit last",
      "Because 0.34 puts the 3 first, and the first decimal digit is worth the most",
    ],
    answer: "Because the decimal must name the same amount of the whole: 3/4 of one whole is 0.75; 0.34 would be a different, smaller amount",
  },
  paired: "1 out of 2 students has a library card. Write the relationship as a ratio, a fraction, and a decimal -> 1 : 2; 1/2; 0.5",
  faded:
    "\"2 out of 5 parts are shaded: fraction = 2/5, decimal = ___\" -> 0.4",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "3/4", parts: 4, shaded: 3 }],
      line: { max: 1, divisions: 4, points: [{ at: { n: 3, d: 4 }, label: "3/4", sublabel: "0.75" }] },
      caption:
        "A bar split into 4 equal parts, 3 shaded — and the same amount on the line, three quarters of the way from 0 to 1. One relationship, four writings: 3 : 4, 3/4, 0.75 and, out of 100, 75%.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [{ label: "1/2", parts: 2, shaded: 1 }],
      line: { max: 1, divisions: 2, points: [{ at: { n: 1, d: 2 }, label: "1/2", sublabel: "0.5" }] },
      caption:
        "Half of the bar shaded, and the halfway point of the line: 1 : 2, 1/2 and 0.5 all name this same amount.",
    } satisfies VisualSpec,
  },
};

export const G5U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 3/5 as a part-whole ratio and as a decimal.",
    answer: "3 : 5; 0.6", accept: ["3 : 5 and 0.6", "3:5; 0.6", "3:5, 0.6"],
    visual: {
      kind: "fraction",
      bars: [{ label: "3/5", parts: 5, shaded: 3 }],
      caption:
        "The fraction in the question, drawn: 3 shaded parts of a 5-part whole. The ratio keeps these same two numbers; for the decimal, rename the bar in tenths.",
    },
    hints: [
      "In 3/5, which number is the part and which is the whole?",
      "Bar model: 5 equal parts, 3 shaded. The ratio names the same shaded-to-whole comparison. For the decimal, rewrite with denominator 10: 3/5 = 6/10.",
      "Ratio: (part) : (whole). Decimal: read 6/10 as a decimal.",
    ],
    wrongFeedback:
      "The ratio keeps the same two numbers: 3 to 5. For the decimal, 3/5 = 6/10 = 0.6.",
  },
  {
    n: 2, type: "short",
    question: "Write 0.35 as a fraction and as a percent.",
    answer: "35/100; 35%", accept: ["35/100 and 35%", "35/100, 35%"],
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 35,
      caption:
        "0.35 shades 35 small squares of the hundred grid. The fraction counts the shaded squares over all the squares; the percent is that same shaded count with a % sign.",
    },
    hints: [
      "What place is the 5 in, in 0.35? What does that say the denominator is?",
      "Hundred grid: 0.35 shades 35 of 100 squares. The fraction counts shaded squares over all squares.",
      "Fraction: 35 over 100. Percent: the shaded count itself, with a % sign.",
    ],
    wrongFeedback:
      "0.35 is 35 hundredths: 35/100. A percent is that same amount out of 100.",
  },
  {
    n: 3, type: "short",
    question: "Write 45% as a fraction and as a decimal.",
    answer: "45/100; 0.45", accept: ["45/100 and 0.45", "45/100, 0.45"],
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 45,
      caption:
        "45 small squares of the hundred grid are shaded — 45 out of 100. Write that count as a fraction over 100, and as a decimal in hundredths.",
    },
    hints: [
      "What does the % sign promise about the whole?",
      "Hundred grid: 45% shades 45 squares out of 100.",
      "Fraction: 45 over 100. Decimal: 45 hundredths written in decimal places.",
    ],
    wrongFeedback:
      "45% means 45 out of 100 - that is the fraction. Hundredths give the decimal 0.45.",
  },
  {
    n: 4, type: "mc",
    question: "Which is NOT the same relationship as 1 out of 4?",
    choices: ["1 : 4", "1/4", "0.14", "25%"], answer: "0.14",
    hints: [
      "Convert each option back to \"out of 4\" thinking - which one names a different amount of the whole?",
      "1/4 sits at 0.25 on the number line and equals 25/100. Check option C against the number line: 0.14 is much closer to 0.",
      "The odd one out is the decimal that does not equal 0.25.",
    ],
    wrongFeedback:
      "1/4 = 0.25, not 0.14. Writing the two numbers side by side after a decimal point is not a conversion.",
  },
  {
    n: 5, type: "mc",
    question: "9 out of 10 written as a percent is:",
    choices: ["9%", "90%", "0.9%", "19%"], answer: "90%",
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 90,
      caption:
        "9 out of 10 fills 9 full rows of the hundred grid. Count the shaded squares row by row — the percent is that count out of 100.",
    },
    hints: [
      "Percent means out of 100. What must 9/10 be renamed as?",
      "Hundred grid: 9 full rows of 10 = 90 squares.",
      "Write the renamed amount (out of 100) with a % sign.",
    ],
    wrongFeedback:
      "9/10 = 90/100. The percent renames the amount out of 100 - it is 90%.",
  },
  {
    n: 6, type: "short",
    question: "6 out of 8 players scored a goal. Write this relationship as a percent.",
    answer: "75%", accept: ["75% (6/8 = 3/4 = 75/100)"],
    visual: {
      kind: "fraction",
      bars: [{ label: "6/8", parts: 8, shaded: 6 }],
      caption:
        "6 shaded parts of an 8-part bar. Group the parts into quarters: the shaded amount is 3 of the 4 quarter-parts, and each quarter is 25 out of 100.",
    },
    hints: [
      "What fraction is 6 out of 8? Can it be renamed as quarters?",
      "Bar: 8 parts, 6 shaded = 3 of 4 quarter-parts. Quarters rename to hundredths: each quarter is 25/100.",
      "3 quarters x 25 = the percent number.",
    ],
    wrongFeedback:
      "6/8 is the same amount as 3/4. Three quarters of 100 is 75, so 75%.",
  },
  {
    n: 7, type: "short",
    question: "In a class of 20 students, 5 students take the bus. Write this part-whole relationship all four ways: ratio, fraction, decimal, percent.",
    answer: "5 : 20; 5/20; 0.25; 25%", accept: ["5:20; 5/20; 0.25; 25%", "5 : 20, 5/20, 0.25, 25%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "5 parts take the bus of 20 parts students in all", parts: 20, shaded: 5 }],
      caption:
        "The part is the 5 shaded parts; the whole bar is all 20 students. Those two numbers appear in every form — rename the bar in hundredths to unlock the decimal and the percent.",
    },
    hints: [
      "Name the part and the whole. Those two numbers appear in every form.",
      "Ratio table: part = 5, whole = 20. Rename 5/20 with denominator 100 (multiply both by 5) - that one rename unlocks the decimal and the percent.",
      "Ratio: 5 : (whole). Fraction: 5/(whole). Decimal and percent: read them off the renamed /100 fraction.",
    ],
    wrongFeedback:
      "Keep the part (5) and whole (20) fixed. 5/20 = 25/100, which gives both the decimal and the percent.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says: \"3 out of 10 is 3%, because the first number is 3.\" Find Jae's error and write the correct percent.",
    answer: "30%", accept: ["Error: a percent must rename the amount out of 100; the part number alone is not the percent. 3/10 = 30/100, so the correct percent is 30%.", "30 percent"],
    visual: {
      kind: "array",
      layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 30,
      caption:
        "3 out of 10 shades 3 full rows of the hundred grid — count the squares. Jae's 3% would shade only 3 single squares, a tiny corner of this picture.",
    },
    hints: [
      "Is 3 out of 10 the same amount as 3 out of 100? Picture both bars.",
      "Hundred grid: 3/10 shades 3 full rows - count the squares.",
      "The percent is the number of shaded squares out of 100: rename 3/10 as (something)/100 first.",
    ],
    wrongFeedback:
      "3 out of 10 is much more than 3 out of 100. Rename the fraction with denominator 100 first.",
  },
  {
    n: 9, type: "short",
    question: "Write 0.8 as a fraction and as a percent.",
    answer: "8/10; 80%", accept: ["4/5; 80%", "8/10 and 80%", "8/10, 80%"],
    visual: {
      kind: "fraction",
      bars: [],
      line: { max: 1, divisions: 10, points: [{ at: { n: 8, d: 10 }, label: "0.8" }] },
      caption:
        "0.8 sits 8 tenths of the way from 0 to 1. The fraction counts those tenths; the percent renames the same landing out of 100.",
    },
    hints: [
      "0.8 is 8 of which place value - tenths or hundredths?",
      "Number line: 0.8 is 8 tenths of the way to 1; out of 100 it is 80 hundredths.",
      "Fraction: 8 over 10. Percent: 80 with a % sign.",
    ],
    wrongFeedback:
      "0.8 is 8 tenths: 8/10. Out of 100 that same amount is 80, so 80%.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A goalie saved 17 out of 20 shots. Write this relationship all four ways: ratio, fraction, decimal, percent.",
    answer: "17 : 20; 17/20; 0.85; 85%", accept: ["17:20; 17/20; 0.85; 85%", "17 : 20, 17/20, 0.85, 85%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "17 parts saved of 20 parts shots in all", parts: 20, shaded: 17 }],
      caption:
        "The part is the 17 shaded parts; the whole bar is all 20 shots. Keep both numbers fixed in every form — rename the bar in hundredths (×5) for the decimal and the percent.",
    },
    hints: [
      "Name the part and the whole; they stay fixed in all four forms.",
      "Rename 17/20 to hundredths: multiply both numbers by 5.",
      "Ratio: 17 : (whole). Decimal: the hundredths rename in decimal places. Percent: the hundredths count with a % sign.",
    ],
    wrongFeedback:
      "17/20 = 85/100 (multiply both numbers by 5). The decimal is 85 hundredths, and the percent is 85%.",
  },
];
