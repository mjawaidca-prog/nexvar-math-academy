// Lesson G4U06 L3 - transcribed from curriculum/content/G4U06-percentages.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U06L3_GOAL =
  "I can compare and order percentages - and compare a percent with a fraction or a decimal - by making all the names count out of the same whole of 100.";

export const G4U06L3_VOCAB = [
  { term: "Compare", def: "to decide which amount is greater, which is less, or if they are equal." },
  { term: "Greatest", def: "the biggest amount in a set." },
  { term: "Least", def: "the smallest amount in a set." },
];

export const G4U06L3_TEACHING = {
  workedExample:
    "Which is greater: 45% or 54%? Step 1: Both percents count out of the same whole - 100. No renaming is needed. Step 2: Compare the counts: 54 squares of the grid against 45 squares. Step 3: 54 > 45, so 54% is greater. Model both ways: two hundred grids shaded to 45 and 54 (the second clearly fuller), and the two points on the pre-segmented 0-2 line - 54% = 0.54 sits to the right of 45% = 0.45, and bigger numbers sit further right. Say the rule plainly: percents are easy to compare because every percent is a count out of the same 100. Comparing the AMOUNTS behind two percents also needs the wholes behind them to be the same size. Fractions with different denominators do not count out of 100 - that is why we rename them into percents or into a common denominator first.",
  selfExplanation: {
    prompt: "Why can 45% and 54% be compared right away, with no renaming?",
    choices: [
      "Because both count out of the same whole of 100",
      "Because both have two digits",
    ],
    answer: "Because both count out of the same whole of 100",
  },
  paired: "Order from least to greatest: 30%, 12%, 85%. -> 12%, 30%, 85%",
  faded:
    "\"Compare 68% and 86%: the counts are 68 and 86 out of the same 100, and 86 > 68, so ___% is greater.\" -> 86%",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 45, label: "45%", tone: "a" }, { value: 54, label: "54%", tone: "b" }],
      caption: "Both percents count out of the same whole of 100 — 45 squares against 54 squares — so the points compare directly: 54% sits further right, and 54% is greater.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 12, label: "12%" }, { value: 30, label: "30%" }, { value: 85, label: "85%" }],
      caption: "Three points on one line, all counting out of 100. Left to right is least to greatest: 12%, 30%, 85%.",
    } satisfies VisualSpec,
  },
};

export const G4U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which is greater: 47% or 74%?",
    answer: "74%",
    hints: [
      "Do these two percents count out of the same whole?",
      "Shade both amounts on grids: 47 squares against 74 squares.",
      "Compare the counts 47 and 74 - the bigger count is the greater percent.",
    ],
    wrongFeedback:
      "Both count out of 100, so compare the counts: 74 squares beat 47 squares.",
  },
  {
    n: 2, type: "short",
    question: "Order from smallest to biggest: 25%, 52%, 8%.",
    answer: "8%, 25%, 52%",
    hints: [
      "All three share the whole 100 - what can you order directly?",
      "Put the three points on the 0-2 line: left to right is smallest to biggest.",
      "The counts in order are 8, then 25, then 52 - attach the % signs back.",
    ],
    wrongFeedback:
      "Same whole (100) for all three, so the order of the percents is the order of the counts: 8 < 25 < 52.",
  },
  {
    n: 3, type: "mc",
    question: "Which amount is LESS than 25%?",
    choices: ["30%", "1/4", "20%", "0.3"], answer: "20%",
    hints: [
      "The choices wear different names. Rename each one as a percent.",
      "B: 1/4 in hundredths is 25/100. D: 0.3 in hundredths is 30/100.",
      "The percents are 30, 25, 20, 30 - the one below 25 is the count of 20.",
    ],
    wrongFeedback:
      "Rename everything as a percent: A is 30%, B is 1/4 = 25% (equal, not less), D is 0.3 = 30%. Only C (20%) is below 25%.",
  },
  {
    n: 4, type: "short",
    question: "Is 1/2 bigger than 40%? Answer yes or no, and give the percent for 1/2.",
    answer: "Yes - 1/2 = 50%", accept: ["Yes; 50%", "Yes - 1/2 = 50%, and 50% > 40%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "1/2", parts: 2, shaded: 1, benchmark: { at: { n: 1, d: 2 }, label: "1/2" } }],
      caption: "Half of the bar is half of the whole: 1/2 = 50 out of 100. Compare that percent with 40%: is 1/2 bigger: ?",
    },
    hints: [
      "What is 1/2 as a percent? (A benchmark from L2.)",
      "Half the grid is 50 squares: 1/2 = 50%.",
      "Compare 50 with 40 and answer yes or no.",
    ],
    wrongFeedback:
      "Rename 1/2 first: 1/2 = 50/100 = 50%. Then compare counts: 50 > 40. Never compare \"1/2\" with \"40\" directly.",
  },
  {
    n: 5, type: "short",
    question: "On one game, Amara scored 68% of the stars. On another game, she scored 86% of the stars. On which game did she do better?",
    answer: "The 86% game", accept: ["The game with 86%", "86%", "The second game (86%)"],
    visual: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 68, label: "68%", tone: "a" }, { value: 86, label: "86%", tone: "b" }],
      caption: "Both scores count out of the same whole of 100. The point further right names the better game: ?",
    },
    hints: [
      "Both percents are counts out of 100, so the percents themselves can be compared directly.",
      "68 squares of a grid against 86 squares - which grid is fuller?",
      "The bigger count, 86, names the better game.",
    ],
    wrongFeedback:
      "Both scores count out of 100 stars' worth of parts: 86 out of 100 beats 68 out of 100.",
  },
  {
    n: 6, type: "short",
    question: "Compare 0.7 and 65%. Use <, >, or =.",
    answer: ">", accept: ["0.7 > 65%", "0.7 = 70%, so 0.7 > 65%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "0.7 = 7/10", parts: 10, shaded: 7 }],
      caption: "7 tenths shaded. Renamed in hundredths that is ? squares of the grid — compare that percent with 65% and choose <, >, or =.",
    },
    hints: [
      "The names do not match - what must happen before comparing?",
      "Rename 0.7 in hundredths on the grid: 7 full rows is how many squares?",
      "0.7 = 70%, and 70 compared with 65 gives the symbol.",
    ],
    wrongFeedback:
      "Convert first: 0.7 is seven tenths = 70 hundredths = 70%. Now compare 70% with 65%.",
  },
  {
    n: 7, type: "mc",
    question: "Which amount is the biggest?",
    choices: ["3/4", "70%", "0.72"], answer: "3/4",
    hints: [
      "Rename all three amounts into one form - percents.",
      "A: 3/4 with denominator 100 (factor 25). C: 0.72 counts hundredths directly.",
      "The three percents are 75, 70, 72 - the biggest is the one that came from 3/4.",
    ],
    wrongFeedback:
      "Rename all as percents: A is 3/4 = 75%, B is 70%, C is 0.72 = 72%. 75% wins - the fraction's small digits hide the biggest amount until you rename it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"9% is more than 90%, because 9 is a bigger digit than the digits in 90.\" Find Leo's mistake and say which percent is really more.",
    answer: "90% is more", accept: ["Leo compared single digits instead of the counts. A percent is a count out of 100: 9% is 9 out of 100 and 90% is 90 out of 100. 90 is the bigger count, so 90% is much more (almost the whole grid, against 9 squares).", "90%"],
    visual: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 9, label: "9%", tone: "a" }, { value: 90, label: "90%", tone: "b" }],
      caption: "Read the counts, not the digits: 9% sits near the start of the line; 90% sits near the whole. The percent that is really more is ?",
    },
    hints: [
      "In 90%, is the count 9, 0, or 90?",
      "Shade both: 9% is 9 squares; 90% is the grid with only 10 squares left white.",
      "The counts are 9 and 90 - the bigger count is the bigger percent, and it is not the one Leo chose.",
    ],
    wrongFeedback:
      "Read the whole number in front of the % sign - 90, not its separate digits. Ninety shaded squares is nearly the whole grid; nine squares is a small corner.",
  },
  {
    n: 9, type: "short",
    question: "A jar is 2/5 full of marbles. A box is 45% full of counters. Which container is fuller?",
    answer: "The box (45%)", accept: ["The box - the jar is 2/5 = 40% full", "The box", "Box"],
    visual: {
      kind: "fraction",
      bars: [{ label: "2/5", parts: 5, shaded: 2 }],
      caption: "The jar is 2/5 full. Rename fifths with denominator 100 — the factor is 20 — then compare its percent with the box's 45%: ?",
    },
    hints: [
      "One container is named by a fraction, the other by a percent. Rename the fraction.",
      "2/5 with denominator 100: the factor is 20.",
      "The jar is 40% full; compare 40 with 45.",
    ],
    wrongFeedback:
      "Rename the jar: 2/5 = 40/100 = 40%. Compare 40% with 45% - the box is fuller, even though the fraction \"looks\" small.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from biggest to smallest: 35%, 0.4, 3/10.",
    answer: "0.4, 35%, 3/10", accept: ["0.4 (40%), 35%, 3/10 (30%)"],
    visual: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 30, label: "3/10" }, { value: 35, label: "35%" }, { value: 40, label: "0.4" }],
      caption: "All three names placed as counts out of 100 on one line. Read the points right to left to order them biggest to smallest: ?",
    },
    hints: [
      "Three different name-forms - rename all of them as percents.",
      "0.4 = 40 hundredths; 3/10 = 30 hundredths (each tenth is 10 hundredths).",
      "Order the counts 40, 35, 30 from biggest to smallest, then write back the original names in that order.",
    ],
    wrongFeedback:
      "Rename everything as a percent first: 0.4 = 40% and 3/10 = 30%. Then order the counts: 40, 35, 30 - and write the ORIGINAL names back in that order.",
  },
];
