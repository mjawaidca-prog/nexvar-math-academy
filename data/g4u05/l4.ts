// Lesson G4U05 L4 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U05L4_GOAL =
  "I can switch between a fraction with denominator 10 or 100 and its decimal - they are the same number, at the same point on the number line.";

export const G4U05L4_VOCAB = [
  { term: "Decimal", def: "a number written with a decimal point, like 0.7; it is another way to write a fraction." },
  { term: "Decimal point", def: "the dot that separates the wholes from the parts of a whole." },
  { term: "Tenth", def: "one of 10 equal parts of a whole; 1/10 = 0.1." },
  { term: "Hundredth", def: "one of 100 equal parts of a whole; 1/100 = 0.01." },
];

export const G4U05L4_TEACHING = {
  workedExample:
    "Write 7/10 as a decimal, and 0.4 as a fraction. Step 1: A denominator of 10 means tenths. 7/10 is \"seven tenths,\" written 0.7 - the 7 sits in the tenths place, right after the decimal point. Step 2: Going the other way: 0.4 is \"four tenths,\" written 4/10. 0.7 and 7/10 are marked at the same point. Say it plainly: the decimal and the fraction are two names for one number. Nothing is \"converted into\" a different number.",
  selfExplanation: {
    prompt: "In 0.7, what does the 7 tell us?",
    choices: [
      "There are 7 tenths - 7 parts of size 1/10",
      "There are 7 hundredths - 7 parts of size 1/100",
      "0.7 is 7 wholes written small",
    ],
    answer: "There are 7 tenths - 7 parts of size 1/10",
  },
  paired: "Write 3/10 as a decimal, and write 0.9 as a fraction. -> 0.3; 9/10",
  faded:
    "\"0.5 is five tenths, so 0.5 = ___/10, which also simplifies to ___.\" -> 5/10; 1/2",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "7/10", parts: 10, shaded: 7 }], line: { divisions: 10, points: [{ at: { n: 7, d: 10 }, label: "7/10", sublabel: "0.7" }] }, caption: "7 of 10 parts — on the tenths line that point is named 0.7." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "3/10", parts: 10, shaded: 3 }], line: { divisions: 10, points: [{ at: { n: 3, d: 10 }, label: "3/10", sublabel: "0.3" }] }, caption: "3 of 10 parts — on the tenths line that point is named 0.3." } satisfies VisualSpec,
  },
};

export const G4U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 9/10 as a decimal.",
    answer: "0.9",
    visual: { kind: "fraction", bars: [{ label: "9/10", parts: 10, shaded: 9 }], line: { divisions: 10, points: [{ at: { n: 9, d: 10 }, label: "9/10", sublabel: "?" }] }, caption: "9 of 10 parts shaded. The decimal name of this point counts tenths after the point: ?" },
    hints: [
      "What does a denominator of 10 name - tenths or hundredths?",
      "On the tenth strip, shade 9 of 10 parts. The decimal counts tenths right after the point.",
      "Nine tenths is written with 9 in the tenths place: 0.?",
    ],
    wrongFeedback:
      "Denominator 10 means tenths. The 9 goes in the tenths place, right after the decimal point - not 9.0 and not 0.09.",
  },
  {
    n: 2, type: "short",
    question: "Write 63/100 as a decimal.",
    answer: "0.63",
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 63, caption: "63 small squares of the hundred grid: 6 full rows and 3 more. As a decimal, that is 63 hundredths: ?" },
    hints: [
      "Denominator 100 names which place?",
      "On the hundred grid, 63 small squares shaded is 6 full rows (60) and 3 more. The decimal needs tenths and hundredths digits.",
      "63 hundredths = 6 tenths and 3 hundredths: 0.6?",
    ],
    wrongFeedback:
      "Denominator 100 means hundredths: the last digit must land in the hundredths place. 0.63 has 6 tenths and 3 hundredths = 63 hundredths.",
  },
  {
    n: 3, type: "mc",
    question: "0.6 written as a fraction is:",
    choices: ["6/100", "6/10", "60/10", "1/6"], answer: "6/10",
    hints: [
      "Read 0.6 aloud in words - \"six ___.\"",
      "Six tenths means 6 parts of size 1/10. Which choice says that?",
      "Denominator 10, numerator 6.",
    ],
    wrongFeedback:
      "0.6 is read \"six tenths.\" A (6/100) is 0.06 - ten times smaller. C is 6 wholes. D is about 0.17.",
  },
  {
    n: 4, type: "short",
    question: "Write 0.85 as a fraction with denominator 100.",
    answer: "85/100",
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 85, caption: "85 small squares of the hundred grid are shaded — 85 hundredths. The fraction with denominator 100 is ?/100." },
    hints: [
      "In 0.85, the 5 sits in which place?",
      "Hundredths are counted out of 100 on the grid: 0.85 shades 85 small squares.",
      "85 parts out of 100: ?/100.",
    ],
    wrongFeedback:
      "0.85 is eighty-five hundredths: the numerator counts hundredths, so it is 85, and the denominator is 100.",
  },
  {
    n: 5, type: "short",
    question: "On a 0-2 number line marked in tenths, the point for 0.3 is also named by a fraction with denominator 10. Which fraction?",
    answer: "3/10",
    visual: { kind: "fraction", bars: [], line: { divisions: 10, points: [{ at: { n: 3, d: 10 }, label: "0.3" }] }, caption: "The point is the third tenth-mark from 0. Its fraction name with denominator 10 counts those same marks: ?" },
    hints: [
      "Each mark on this line is worth one tenth. Count the marks to 0.3.",
      "The fraction with denominator 10 counts the same marks in tenths.",
      "0.3 is the third tenth-mark: numerator 3, denominator 10.",
    ],
    wrongFeedback:
      "Count the tenth-marks: 0.1, 0.2, 0.3 - the third mark is three tenths, 3/10. The decimal and the fraction are the same point.",
  },
  {
    n: 6, type: "short",
    question: "A loonie is 1 dollar. A quarter is worth 25/100 of a dollar. Write the value of a quarter as a decimal number of dollars.",
    answer: "0.25", accept: ["0.25 of a dollar", "$0.25"],
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 25, caption: "A quarter of the hundred grid: 25 small squares. 25/100 of a dollar written as a decimal is ?" },
    hints: [
      "The fraction is 25/100 - the decimal must show hundredths.",
      "On the hundred grid, a quarter of the grid is 25 squares. In the decimal, the 5 lands in the hundredths place.",
      "Twenty-five hundredths is written 0.2?",
    ],
    wrongFeedback:
      "25/100 is twenty-five hundredths. The 5 must land in the hundredths place: 0.25. (0.25 of a dollar is 25 cents.)",
  },
  {
    n: 7, type: "short",
    question: "Write 120/100 as a decimal.",
    answer: "1.2",
    visual: { kind: "fraction", bars: [], line: { divisions: 10, points: [{ at: { n: 12, d: 10 }, label: "120/100", sublabel: "?" }] }, caption: "120/100 sits past 1 on the tenths line: one whole and 2 more tenths. Its decimal name is ?" },
    hints: [
      "How many hundredths make one whole?",
      "Split 120 into 100 + 20: one whole and 20 hundredths. 20 hundredths is how many tenths?",
      "One whole and 2 tenths: 1.?",
    ],
    wrongFeedback:
      "100 hundredths make one whole. 120 hundredths is one whole and 20 hundredths (two tenths) more: 1.2. Do not write 0.120 - that is a much smaller number.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana writes: \"5/100 = 0.5.\" Find Ana's mistake and write 5/100 correctly as a decimal.",
    answer: "0.05", accept: ["Ana put the 5 in the tenths place. 5/100 is five hundredths = 0.05. (0.5 is five tenths = 5/10 = 50/100.)"],
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, cell: "tile", filledCells: 5, caption: "5 cells of the hundred are shaded: 5/100 = 0.05 — not 0.5, which would shade 50." },
    hints: [
      "Is 5/100 a big amount or a tiny amount? Compare it with half a whole.",
      "Shade 5 small squares on the hundred grid. Now shade 0.5 - half the grid. Are they the same?",
      "They are not. The decimal for 5/100 keeps the tenths place at 0 and puts 5 in the hundredths place: 0.0?",
    ],
    wrongFeedback:
      "Compare the sizes: 5/100 is a tiny amount - 5 small squares of a hundred grid. But 0.5 is half a whole. The 5 must sit in the hundredths place, with a zero holding the tenths place: 0.05.",
  },
  {
    n: 9, type: "mc",
    question: "Which decimal equals 3/10?",
    choices: ["3.0", "0.03", "0.3", "30"], answer: "0.3",
    hints: [
      "Is 3/10 more or less than 1 whole? That removes two choices.",
      "Three tenths versus three hundredths - which one is 3/10?",
      "The 3 belongs in the tenths place: 0.?",
    ],
    wrongFeedback:
      "3/10 is three tenths - less than 1, so A and D are out. B (0.03) is three hundredths, ten times smaller. C puts the 3 in the tenths place.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write 175/100 as a decimal, and as a mixed number.",
    answer: "1.75; 1 75/100", accept: ["1.75 and 1 75/100", "1.75, 1 75/100"],
    visual: { kind: "fraction", bars: [], line: { divisions: 20, points: [{ at: { n: 35, d: 20 }, label: "175/100", sublabel: "?" }] }, caption: "175/100 sits between 1 and 2 on the line, three quarters of the way to 2. Its decimal and mixed-number names are ?" },
    hints: [
      "Split 175 hundredths into a whole part and a leftover part.",
      "100 hundredths = 1 whole; 75 hundredths remain. On the line, that point is between 1 and 2, three quarters of the way.",
      "Decimal: 1.?? with hundredths 75. Mixed number: 1 and 75/100.",
    ],
    wrongFeedback:
      "Split it: 175/100 = 100/100 + 75/100 = 1 + 0.75. The mixed number keeps 75 hundredths after the whole; the decimal writes the same amount as 1.75.",
  },
];
