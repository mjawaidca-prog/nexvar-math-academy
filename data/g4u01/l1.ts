// Lesson G4U01 L1 - transcribed from curriculum/content/G4U01-place-value-decimals.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U01L1_GOAL =
  "I can read a place-value chart, name the place of any digit in a number up to 1 000 000, including tenths and hundredths, and say what each place is worth.";

export const G4U01L1_VOCAB = [
  { term: "Digit", def: "one of the symbols 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 used to write numbers." },
  { term: "Place value", def: "the value of the place a digit sits in. The same digit is worth different amounts in different places." },
  { term: "Tenth", def: "one of 10 equal parts of one whole. Written 0.1." },
  { term: "Hundredth", def: "one of 100 equal parts of one whole. Written 0.01." },
];

export const G4U01L1_TEACHING = {
  workedExample:
    "Put 46,275.38 on the chart. Chart places, left to right: ten thousands | thousands | hundreds | tens | ones . tenths | hundredths. 46,275.38 -> 4 in ten thousands, 6 in thousands, 2 in hundreds, 7 in tens, 5 in ones, then the decimal point, 3 in tenths, 8 in hundredths. Say it plainly: the decimal point is a fence post. Whole numbers live on the left of it. Tenths and hundredths live on the right of it. Reading the number aloud: \"forty-six thousand, two hundred seventy-five and thirty-eight hundredths.\" The word and tells your ear where the decimal point is. (In French books the same number is written 46 275,38 - a comma does the job of the point. Same number, same value.)",
  selfExplanation: {
    prompt: "The first place to the right of the decimal point is...",
    choices: [
      "the ones place",
      "the tenths place",
    ],
    answer: "the tenths place",
  },
  paired: "In 8,506.29, name the place of the digit 2 and the digit 9. -> 2 is in the tenths place; 9 is in the hundredths place.",
  faded:
    "\"In 730,915.62: the digit in the hundred thousands place is 7. The digit in the hundredths place is ___\" -> 2",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "46,275.38",
      caption:
        "46,275.38 on the chart: 4 ten thousands, 6 thousands, 2 hundreds, 7 tens, 5 ones — then the point — 3 tenths, 8 hundredths. The point is the fence post: whole numbers live on its left, tenths and hundredths on its right.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "8,506.29",
      caption:
        "In 8,506.29, look right of the point: the 2 sits in the tenths place, and the 9 sits in the hundredths place.",
    } satisfies VisualSpec,
  },
};

export const G4U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 52,384.17, what is the place value of the digit 7?",
    answer: "The hundredths place", accept: ["hundredths place", "hundredths"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "52,384.17",
      highlightPlace: "hundredths",
      caption:
        "Count the places after the point in 52,384.17: the 1 is first (tenths), the 7 is second — the 7 sits in the hundredths place.",
    },
    hints: [
      "Where is the decimal point in 52,384.17, and which digits come after it?",
      "On the chart: ones . tenths | hundredths - count the places after the point: 1 is first, 7 is second.",
      "The first place after the point is tenths, the second is hundredths. The 7 sits in the second place.",
    ],
    wrongFeedback:
      "Find the decimal point first. The first place after it is tenths; the second place is hundredths. The 7 is the second digit after the point.",
  },
  {
    n: 2, type: "short",
    question: "Write 6 tenths and 3 hundredths as a decimal number.",
    answer: "0.63",
    hints: [
      "Which place comes first after the decimal point - tenths or hundredths?",
      "Chart: 0 . [tenths: 6] [hundredths: 3].",
      "Put 6 in the tenths place and 3 in the hundredths place, with 0 ones.",
    ],
    wrongFeedback:
      "Tenths go in the first place after the point, hundredths in the second: 0.63. If you wrote 0.36, the digits swapped places.",
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 4 in the ten thousands place?",
    choices: ["4,382", "84,215", "140,926", "27,409"], answer: "140,926",
    hints: [
      "Count the places in each number from the right: ones, tens, hundreds, thousands, ten thousands.",
      "In C, the digits from the right are 6, 2, 9, 0, 4, 1 - the fifth one is the 4.",
      "Only one choice has its 4 exactly five places from the right.",
    ],
    wrongFeedback:
      "Count places from the ones: ones, tens, hundreds, thousands, ten thousands. In 140,926 the 4 is the fifth digit from the right - the ten thousands place. In A the 4 is in the thousands place; in B it is also thousands; in D it is hundreds.",
  },
  {
    n: 4, type: "short",
    question: "How many hundredths are there in 0.58 altogether?",
    answer: "58 hundredths", accept: ["58"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      filledCells: 58,
      caption: "58 of the 100 small squares are shaded: 0.58 is 58 hundredths in all.",
    },
    hints: [
      "How many hundredths is 5 tenths worth?",
      "One tenth is 10 hundredths, so 5 tenths = 50 hundredths; add the 8 hundredths.",
      "50 hundredths plus 8 hundredths - count them together.",
    ],
    wrongFeedback:
      "Do not just read the last digit. 5 tenths is 50 hundredths, and 50 + 8 = 58 hundredths in total.",
  },
  {
    n: 5, type: "short",
    question: "A stadium sold 126,450 tickets this season. What is the value of the digit 6?",
    answer: "6,000", accept: ["6000"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "126,450",
      highlightPlace: "thousands",
      caption: "The 6 stands in the thousands place of 126,450, so it is worth 6,000.",
    },
    hints: [
      "Find the 6 in 126,450. What place is it in?",
      "Chart the number: 1 hundred thousands, 2 ten thousands, then the 6.",
      "The digit after ten thousands is thousands. The value is 6 copies of that place.",
    ],
    wrongFeedback:
      "The 6 sits in the thousands place, so it is worth 6 thousands. Naming the place ('thousands') is step one; the value is 6 x 1,000.",
  },
  {
    n: 6, type: "short",
    question: "30 hundredths is the same as ___ tenths.",
    answer: "3 tenths", accept: ["3"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      filledCells: 30,
      caption:
        "30 hundredths shaded. They fill exactly 3 full rows of 10 — and 3 rows of hundredths are 3 tenths.",
    },
    hints: [
      "How many hundredths make exactly one tenth?",
      "Picture 30 hundredths grouped in bundles of 10.",
      "Bundles of 10 in 30: count them - 10, 20, 30.",
    ],
    wrongFeedback:
      "Ten hundredths bundle into one tenth. Count the bundles in 30 hundredths: 30 / 10 = 3.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is the largest?",
    choices: ["0.7", "0.07", "0.70", "0.77"], answer: "0.77",
    hints: [
      "Two choices are secretly the same number. Which two?",
      "Pad each choice to hundredths: 0.70, 0.07, 0.70, 0.77.",
      "Compare the padded versions digit by digit from the tenths place.",
    ],
    wrongFeedback:
      "Write every choice with two decimal places: 0.70, 0.07, 0.70, 0.77. Now the hundredths decide it. A zero at the end of a decimal does not change its value, so A and C are exactly equal - and both are smaller than D.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina says: \"In 45.8, the 8 is worth 8 hundredths, because it comes after the decimal point.\" Find Mina's mistake and give the correct value of the 8.",
    answer: "8 tenths (0.8)", accept: ["Mina's mistake: not every digit after the point is a hundredth. The FIRST place after the point is tenths. The 8 is in the tenths place, so it is worth 8 tenths (0.8).", "The 8 is in the tenths place, worth 8 tenths", "8 tenths", "0.8", "8 tenths = 0.8", "Tenths - 0.8"],
    visual: {
      kind: "fraction",
      bars: [{ label: "8/10", parts: 10, shaded: 8 }],
      caption:
        "The 8 is the FIRST digit after the decimal point — the tenths place. Shaded: 8 of 10 equal parts of one whole, so the 8 is worth 8 tenths (0.8), not 8 hundredths.",
    },
    hints: [
      "In 45.8, how many places after the point does the 8 sit in - first or second?",
      "Chart: ones . tenths | hundredths. The 8 is in the first seat after the point.",
      "The first seat after the point has its own name, and it is not hundredths. State the name and 8 copies of it.",
    ],
    wrongFeedback:
      "The 8 is the FIRST digit after the point, so it sits in the tenths place. It is worth 8 tenths (0.8), not 8 hundredths.",
  },
  {
    n: 9, type: "short",
    question: "A number is built on a chart: hundred thousands 3, ten thousands 0, thousands 7, hundreds 4, tens 9, ones 2, tenths 5, hundredths 6. Write the number.",
    answer: "307,492.56", accept: ["307492.56"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "307,492.56",
      caption:
        "The filled chart reads left to right: 3 hundred thousands, 0 ten thousands, 7 thousands, 4 hundreds, 9 tens, 2 ones — then the point — 5 tenths, 6 hundredths. Keep the 0 in its seat, or every digit after it slides.",
    },
    hints: [
      "How many whole-number places are filled before the decimal point?",
      "Write the digits in order: 3, 0, 7, 4, 9, 2, then the point, then 5, 6.",
      "Group the whole part in threes from the right to place the comma: 307,492 - then add the decimal part.",
    ],
    wrongFeedback:
      "Keep the zero! The ten thousands place is 0, and dropping it slides every other digit into the wrong place.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A town's population is 850,362. (a) What is the value of the digit 5? (b) The town grows by 10 hundreds. What is the new population?",
    answer: "(a) 50,000 (b) 851,362", accept: ["50,000; 851,362", "50000 and 851362", "50,000, 851,362"],
    hints: [
      "For (a), which place holds the 5? For (b), what is 10 hundreds worth in thousands?",
      "(a) Chart: 8 hundred thousands, 5 ten thousands. (b) 10 hundreds = 1,000; add 1,000 to 850,362.",
      "(a) 5 copies of the ten-thousands place. (b) Only the thousands digit changes when you add exactly one thousand.",
    ],
    wrongFeedback:
      "For (a): the 5 is in the ten thousands place. For (b): 10 hundreds is the same as 1 thousand, so the thousands digit grows by 1.",
  },
];
