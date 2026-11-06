// Lesson G4U05 L5 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U05L5_GOAL =
  "I can use the number line to rename, simplify, compare, and switch fractions to decimals - because equivalent fractions are the same point, no matter which name I use.";

export const G4U05L5_VOCAB = [
  { term: "Point", def: "the exact spot a number lives on the number line; equivalent fractions share one point." },
  { term: "Name", def: "any of the many ways to write the same number (fraction, simplest form, or decimal)." },
];

export const G4U05L5_TEACHING = {
  workedExample:
    "Find every name for the halfway point. Step 1: On the 0-2 line, mark 1/2. Now re-mark the same line in quarters: the point is also 2/4. Step 2: Re-mark in tenths: the point is also 5/10. Re-mark in hundredths: also 50/100. Step 3: As a decimal, the point is 0.5. Five names - 1/2, 2/4, 5/10, 50/100, 0.5 - one point, one amount. Say it plainly: renaming never moves the point. If a \"new name\" lands somewhere else on the line, it is not a rename - it is a different number.",
  selfExplanation: {
    prompt: "How can you test whether two fractions are really equivalent?",
    choices: [
      "Check that both fractions have the same denominator",
      "Place both on the number line - equivalent fractions land on exactly the same point",
      "Check that the two fractions have the same numerator",
    ],
    answer: "Place both on the number line - equivalent fractions land on exactly the same point",
  },
  paired: "Name the point 3/4 in eighths, and again in twelfths. -> 3/4 = 6/8 = 9/12",
  faded:
    "\"The point 2/5 in tenths: 2/5 = ___/10, and as a decimal it is ___.\" -> 4/10; 0.4",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 1 }, { label: "2/4", parts: 4, shaded: 2 }, { label: "5/10", parts: 10, shaded: 5 }], line: { divisions: 10, points: [{ at: { n: 1, d: 2 }, label: "1/2", sublabel: "2/4 = 5/10 = 50/100 = 0.5" }] }, caption: "Five names, one point: the halfway point answers to 1/2, 2/4, 5/10, 50/100 and 0.5." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "3/4", parts: 4, shaded: 3 }, { label: "6/8", parts: 8, shaded: 6 }, { label: "9/12", parts: 12, shaded: 9 }], caption: "Cut finer and finer — the shaded length stays 3/4." } satisfies VisualSpec,
  },
};

export const G4U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5/6 = ?/18. Write the missing numerator.",
    answer: "15", accept: ["15 (5/6 = 15/18)", "15/18"],
    visual: { kind: "fraction", bars: [{ label: "5/6", parts: 6, shaded: 5 }, { label: "?/18", parts: 18, shaded: 0 }], caption: "Cut each sixth into 3 parts. The shaded amount stays — recount it in eighteenths: ?/18." },
    hints: [
      "What factor turns 6 into 18?",
      "On the bar, cut each sixth into 3 parts: the 5 shaded sixths become how many shaded eighteenths?",
      "Numerator: 5 x 3 = ?",
    ],
    wrongFeedback:
      "5 x 3 = 15 and 6 x 3 = 18 - the factor is 3, and it must multiply BOTH numbers.",
  },
  {
    n: 2, type: "short",
    question: "Write 10/12 in simplest form.",
    answer: "5/6",
    visual: { kind: "fraction", bars: [{ label: "10/12", parts: 12, shaded: 10 }], caption: "Regroup the twelfths into sixths: the shaded parts regroup into bigger parts. The simplest name is ?" },
    hints: [
      "What factor do 10 and 12 share?",
      "Regroup the twelfths into sixths on the line: 10 shaded twelfths are how many shaded sixths?",
      "10 / 2 = ? and 12 / 2 = ?",
    ],
    wrongFeedback:
      "10 and 12 share a factor of 2: 10 / 2 = 5, 12 / 2 = 6. 5 and 6 share nothing more, so stop there.",
  },
  {
    n: 3, type: "mc",
    question: "Which set of names are ALL the same point on the line?",
    choices: ["1/2, 2/4, 0.5", "1/2, 3/4, 0.5", "2/3, 4/6, 0.6"], answer: "1/2, 2/4, 0.5",
    hints: [
      "Test each set at the point it claims: where does its first name sit?",
      "Set C: 0.6 as a fraction is 6/10 = 3/5. Does 3/5 land on the same point as 2/3? Set A: is 2/4 the same point as 1/2?",
      "Only one set has every name at one point - the set whose decimal is 0.5 and whose fractions both simplify to 1/2.",
    ],
    wrongFeedback:
      "B swaps in 3/4 - a different point. C ends with 0.6, which is 3/5, not 2/3 (2/3 is about 0.67). In A, every name sits exactly at the halfway point.",
  },
  {
    n: 4, type: "short",
    question: "On a 0-2 line marked in sixths, the point 4/6 is marked. Which fraction with denominator 3 names the same point?",
    answer: "2/3",
    visual: { kind: "fraction", bars: [], line: { divisions: 6, points: [{ at: { n: 4, d: 6 }, label: "4/6" }] }, caption: "The point is marked in sixths and does not move. Its simpler name with denominator 3 is ?/3." },
    hints: [
      "The point stays; only the name gets simpler. What is this unit's tool for simpler names?",
      "Divide both numbers of 4/6 by their common factor, 2.",
      "4 / 2 = 2 and 6 / 2 = 3 - the denominator-3 name is ?/3.",
    ],
    wrongFeedback:
      "Simplify: 4 / 2 = 2 and 6 / 2 = 3. The point does not move - 4/6 and 2/3 are one point with two names.",
  },
  {
    n: 5, type: "short",
    question: "Of 12 muffins, 8 are blueberry. Write the fraction of blueberry muffins in simplest form.",
    answer: "2/3",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 4, shadeRows: 2, caption: "12 muffins in 3 equal rows; the 2 shaded rows are the 8 blueberry muffins. The fraction of blueberry muffins in simplest form is ?" },
    hints: [
      "Write the fraction first: blueberry out of all muffins.",
      "Group the 12 muffins into groups of 4: how many groups are blueberry, of how many groups?",
      "8/12 with both numbers divided by 4: 8 / 4 = ? and 12 / 4 = ?",
    ],
    wrongFeedback:
      "The fraction is 8/12. Simplify by the GCF, 4: 8 / 4 = 2, 12 / 4 = 3. 8/12 is a correct name, but the question asks for simplest form.",
  },
  {
    n: 6, type: "short",
    question: "Compare 4/5 and 7/10. Use <, >, or =.",
    answer: ">", accept: ["4/5 > 7/10"],
    visual: { kind: "fraction", bars: [{ label: "4/5", parts: 5, shaded: 4 }, { label: "7/10", parts: 10, shaded: 7, tone: "b" }], caption: "The parts do not match yet. Rename the fifths bar in tenths and the two shadings can be compared: ?" },
    hints: [
      "The parts do not match - rename one fraction.",
      "Rename 4/5 in tenths on the bar: each fifth is 2 tenths.",
      "4/5 = 8/10. Compare 8/10 and 7/10 and pick <, >, or =.",
    ],
    wrongFeedback:
      "Rename 4/5 in tenths: 4/5 = 8/10. Now compare 8/10 with 7/10 - same parts, more of them.",
  },
  {
    n: 7, type: "short",
    question: "Write 0.35 as a fraction with denominator 100.",
    answer: "35/100",
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 35, caption: "0.35 shades 35 small squares of the hundred grid. The fraction with denominator 100 counts those squares: ?/100." },
    hints: [
      "The last digit of 0.35 sits in which place?",
      "On the hundred grid, 0.35 shades 35 small squares. The fraction counts parts out of 100.",
      "Thirty-five parts out of 100: ?/100.",
    ],
    wrongFeedback:
      "0.35 is thirty-five hundredths: numerator 35, denominator 100. (Its simplest form is 7/20, but this question asks for the hundredths name.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai says: \"0.4 = 4/100, because the 4 is in the tenths place and tenths are hundredths.\" Find Kai's mistake and write 0.4 correctly as a fraction with denominator 100.",
    answer: "40/100", accept: ["Kai mixed up the places. 0.4 is four TENTHS = 4/10, and 4/10 = 40/100. (4/100 is 0.04 - ten times smaller.)"],
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 40, caption: "0.4 covers 4 full tenth-strips — 40 small squares, not 4. Kai counted the wrong size of part: the denominator-100 name of 0.4 is ?/100." },
    hints: [
      "Read 0.4 in words - \"four ___.\" Then read 4/100 in words. Are the words the same?",
      "On the grid: 0.4 covers 4 full tenth-strips. Count the small squares in 4 tenth-strips.",
      "Four tenths is 40 hundredths, so the denominator-100 name of 0.4 has numerator 40.",
    ],
    wrongFeedback:
      "Tenths and hundredths are different sizes of part: one tenth is TEN hundredths. 0.4 shades 4 tenth-strips - that is 40 small squares of the hundred grid, not 4.",
  },
  {
    n: 9, type: "short",
    question: "A plank is 15/10 of a metre long. Write its length as a decimal, and in simplest form as a fraction.",
    answer: "1.5 m; 3/2", accept: ["1.5; 3/2", "1.5 m and 3/2"],
    visual: { kind: "fraction", bars: [], line: { divisions: 10, points: [{ at: { n: 15, d: 10 }, label: "15/10", sublabel: "?" }] }, caption: "The plank's point is 15 tenths: one whole and 5 more tenths. Its decimal name and its simplest fraction name are ?" },
    hints: [
      "Two names are asked for: a decimal name and a simplest fraction name. Do them one at a time.",
      "Decimal: 15/10 is 10 tenths (one whole) and 5 tenths more. Simplest form: divide 15 and 10 by their common factor.",
      "Fifteen tenths = 1.?; and 15 / 5 = 3, 10 / 5 = 2 gives ?/2.",
    ],
    wrongFeedback:
      "Decimal: 15/10 is one whole and five tenths = 1.5. Simplest form: divide both numbers by 5 -> 3/2. Both names describe the same plank, and both are bigger than 1 - that is fine.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Put these numbers in order from smallest to biggest: 0.25, 1/2, 2/4, 3/4. (Two of them are the same number - write both names side by side where they belong.)",
    answer: "0.25, 1/2 and 2/4 (same point), 3/4", accept: ["0.25, then 1/2 and 2/4 at the SAME point, then 3/4", "0.25, 1/2, 2/4, 3/4 - 1/2 and 2/4 share a point", "0.25, 1/2, 2/4, 3/4"],
    visual: { kind: "fraction", bars: [], line: { divisions: 4, points: [{ at: { n: 1, d: 4 }, label: "0.25" }, { at: { n: 1, d: 2 }, label: "1/2 = 2/4" }, { at: { n: 3, d: 4 }, label: "3/4" }] }, caption: "Three points, four names: two of the names share one point. Read the line left to right to put them in order: ?" },
    hints: [
      "Before ordering, rename everything into one family. Which names are secretly the same number?",
      "2/4 simplifies to a familiar fraction. 0.25 is 25/100, which simplifies to a fraction in quarters.",
      "In quarters the four numbers are 2/4, 3/4, 2/4, 1/4 - order those, then write the original names back, keeping the tie together.",
    ],
    wrongFeedback:
      "Rename before ordering: 2/4 simplifies to 1/2, so those two share a point and must sit together. 0.25 = 25/100 = 1/4, which is left of halfway; 3/4 is right of halfway.",
  },
];
