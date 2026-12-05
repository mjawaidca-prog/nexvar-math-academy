// Lesson G5U01 L1 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U01L1_GOAL =
  "I can read, write, and take apart numbers up to 10 000 000 and decimals to thousandths, name the value of any digit, and explain how the places mirror each other around the ones place.";

export const G5U01L1_VOCAB = [
  { term: "Digit", def: "one of the symbols 0-9 used to write a number. Digits get their value from where they sit." },
  { term: "Place value", def: "the value a digit has because of its position: in 4,072,531 the 7 sits in the ten-thousands place, so it is worth 70,000." },
  { term: "Thousandths", def: "the third place to the right of the decimal point. One thousandth is 0.001 - one whole split into 1,000 equal parts." },
  { term: "Millions", def: "the place one step left of hundred-thousands. Ten hundred-thousands make one million (1,000,000)." },
];

export const G5U01L1_TEACHING = {
  workedExample:
    "Read and take apart 4,072,531. Step 1 (read the periods): the commas split the number into millions, thousands, ones: 4 million, 72 thousand, 531. Step 2 (name each digit's value): 4 is 4,000,000; 0 is 0 hundred-thousands; 7 is 70,000; 2 is 2,000; 5 is 500; 3 is 30; 1 is 1. Step 3 (the pattern): moving one place left multiplies the value of the place by 10 - the ten-thousands place is worth 10 x the thousands place (10 x 1,000 = 10,000). The 7 stands in the ten-thousands place, one place left of the 2, so the 7 is worth 7 x 10,000 = 70,000 while the 2 is worth 2 x 1,000 = 2,000. Say it plainly: a digit's value is the digit times the value of its place. Place first, digit second.",
  selfExplanation: {
    prompt: "The 7 in 4,072,531 is worth 70,000 because...",
    choices: [
      "7 is a big digit",
      "The 7 sits in the ten-thousands place, and 7 x 10,000 = 70,000",
      "A 7 anywhere in a number is worth 70,000",
    ],
    answer: "The 7 sits in the ten-thousands place, and 7 x 10,000 = 70,000",
  },
  paired: "In 8,305,426, what is the value of the digit 3? -> 300,000 (hundred-thousands place: 3 x 100,000)",
  faded:
    "\"In 6,140,295, the 1 is in the hundred-thousands place, so its value is 1 x 100,000 = ___\" -> 100,000",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "4,072,531",
      highlightPlace: "tenThousands",
      showExpanded: true,
      caption:
        "4,072,531 on the chart, read in periods: 4 million, 72 thousand, 531. The ringed 7 sits in the ten-thousands place, so it is worth 7 × 10,000 = 70,000 — one place left of the 2 (worth 2,000), in a place worth ten times as much.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "8,305,426",
      highlightPlace: "hundredThousands",
      caption:
        "In 8,305,426 the 3 is ringed in the hundred-thousands place: 3 × 100,000 = 300,000.",
    } satisfies VisualSpec,
  },
};

export const G5U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 5,061,843, what is the value of the digit 6?",
    answer: "60,000", accept: ["60000"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "5,061,843",
      highlightPlace: "tenThousands",
      caption:
        "5,061,843 on the chart with the 6 ringed. Name its column first, then multiply the digit by that column's value.",
    },
    hints: [
      "Count the places from the right - which place holds the 6?",
      "Ones, tens, hundreds, thousands, ten-thousands - the 6 lands in the ten-thousands column.",
      "Value = digit x place: 6 x 10,000. Multiply it out and write the product.",
    ],
    wrongFeedback:
      "Count the places from the right before you value the digit: ones, tens, hundreds, thousands, ten-thousands. The 6 in 5,061,843 stands in the ten-thousands place, so it is worth 6 x 10,000 = 60,000.",
  },
  {
    n: 2, type: "short",
    question: "In 6.483, what is the value of the digit 3?",
    answer: "0.003",
    hints: [
      "The 3 is a decimal digit - count its places after the decimal point.",
      "Tenths, hundredths, thousandths: the third decimal place is the thousandths column, worth 0.001 each.",
      "Value = 3 x 0.001. Write that product as a decimal.",
    ],
    wrongFeedback:
      "Count the places after the point before you value the digit: tenths, hundredths, thousandths. The 3 in 6.483 sits in the third place, so it is worth 3 thousandths - not 3 tenths or 3 hundredths.",
  },
  {
    n: 3, type: "mc",
    question: "In which number does the digit 2 have a value of 2,000,000?",
    choices: ["2,405,318", "5,214,036", "7,032,415", "9,420,106"], answer: "2,405,318",
    hints: [
      "A value of 2,000,000 means the 2 stands in which place?",
      "Check each number's millions column: only one number has its 2 there. In B the 2 is worth 200,000; in C, 2,000; in D, 20,000.",
      "The millions place is the seventh column from the right - find the number whose seventh column holds a 2.",
    ],
    wrongFeedback:
      "A value of 2,000,000 means the 2 stands in the millions place - the seventh column from the right. Check each number's millions column: only one number keeps its 2 there.",
  },
  {
    n: 4, type: "short",
    question: "Write 3,406,095 in words.",
    answer: "Three million, four hundred six thousand, ninety-five", accept: ["three million, four hundred six thousand, ninety-five"],
    hints: [
      "Read the number in periods: millions, then thousands, then ones. What are the three chunks?",
      "The thousands chunk is 406 - say it. The ones chunk is 095 - say it as ninety-five (a leading zero in a chunk is silent).",
      "Join the chunks with their period names: \"___ million, ___ thousand, ___.\"",
    ],
    wrongFeedback:
      "Read the number in periods: 3 million, 406 thousand, 95. The thousands chunk is 406 - say it with its period name, or the words stop matching the digits.",
  },
  {
    n: 5, type: "short",
    question: "Write in numerals: five million, twenty thousand, six.",
    answer: "5,020,006", accept: ["5020006"],
    hints: [
      "How many millions? How many thousands? How many ones?",
      "Build the chart: 5 in millions, 0 hundred-thousands, 2 ten-thousands, 0 thousands, 0 hundreds, 0 tens, 6 ones.",
      "Write the digits in chart order, with commas after the millions and thousands columns.",
    ],
    wrongFeedback:
      "Build the chart and let the zeros hold their places: 5 millions, 0 hundred-thousands, 2 ten-thousands, 0 thousands, 0 hundreds, 0 tens, 6 ones. A missing zero moves every digit after it.",
  },
  {
    n: 6, type: "short",
    question: "What number is 10 times greater than 640,000?",
    answer: "6,400,000", accept: ["6400000"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "640,000",
      highlightPlace: "hundredThousands",
      caption:
        "640,000 on the chart: the 6 sits in the hundred-thousands place. Ten times greater shifts every digit one column left — write where each digit lands.",
    },
    hints: [
      "\"10 times greater\" shifts every digit one place which way?",
      "640,000 on the chart: the 6 moves from hundred-thousands to millions, the 4 from ten-thousands to hundred-thousands.",
      "Shift each digit one column left and fill the ones place with 0 - write the shifted number.",
    ],
    wrongFeedback:
      "'10 times greater' shifts every digit one place LEFT, toward the bigger places. The 6 moves from hundred-thousands to millions: 6,400,000.",
  },
  {
    n: 7, type: "short",
    question: "In 8.275, which digit is in the thousandths place?",
    answer: "5",
    hints: [
      "Name the decimal places in order after the point.",
      "Tenths: 2. Hundredths: 7. Thousandths: the next one.",
      "The thousandths column is the third after the point - name the digit standing there.",
    ],
    wrongFeedback:
      "Name the places after the point in order: tenths 2, hundredths 7, thousandths 5. The thousandths place is the third one - the digit standing there is 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"In 3.609, the 9 has a value of 0.9, because it is a decimal digit and 9 is worth nine tenths.\" Find Tom's mistake and give the correct value of the 9.",
    answer: "0.009", accept: ["Tom named the place by the digit instead of by its position. In 3.609 the places after the point are tenths (6), hundredths (0), thousandths (9). The 9 is in the thousandths place, so its value is 0.009, not 0.9."],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "3.609",
      highlightPlace: "thousandths",
      caption:
        "3.609 on the chart, with the 9 ringed. Count the places after the point one at a time — tenths, hundredths, thousandths — and name the column the ringed 9 actually stands in. Its value is 9 copies of that column, not 9 tenths.",
    },
    hints: [
      "Count the 9's position after the decimal point - first, second, or third?",
      "First decimal place = tenths, second = hundredths, third = thousandths. Match the 9 to its column on the chart.",
      "The value is 9 copies of that column's value: 9 x 0.001 - write the product Tom should have given.",
    ],
    wrongFeedback:
      "A digit has no value until you name its place. The 9 in 3.609 is worth 0.009 because it stands in the thousandths place - count the places after the point before you answer.",
  },
  {
    n: 9, type: "short",
    question: "A number is built from these parts: 6 millions, 4 hundred-thousands, 0 ten-thousands, 3 thousands, 5 hundreds, 0 tens, 8 ones. What is the number?",
    answer: "6,403,508", accept: ["6403508"],
    hints: [
      "Lay the parts on the chart in order, largest place first.",
      "The zeros matter: 0 ten-thousands and 0 tens still hold their columns.",
      "Read the chart left to right as one number, commas after millions and thousands.",
    ],
    wrongFeedback:
      "Lay the parts on the chart largest first, and write a 0 in every empty column - 0 ten-thousands and 0 tens still hold their places. Skipping a zero squeezes the number into the wrong places.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In 707.707: (a) what is the value of the 7 in the hundreds place? (b) what is the value of the 7 in the thousandths place?",
    answer: "(a) 700 (b) 0.007", accept: ["700; 0.007", "700 and 0.007"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "707.707",
      highlightPlace: "thousandths",
      caption:
        "707.707 on the chart: three 7s in three different places, mirrored around the ones place. The ringed 7 is the one in the thousandths place — the mirror twin of the hundreds 7 — and mirror places never share a value.",
    },
    hints: [
      "Find each 7: one is three places left of the ones place; the other is three places right of the decimal point.",
      "The mirror: hundreds (100) and thousandths (0.001) sit the same distance from the ones place on opposite sides.",
      "(a) 7 x 100. (b) 7 x 0.001. Write both products - the two 7s must NOT have the same value.",
    ],
    wrongFeedback:
      "The two 7s are not worth the same. Count each 7's distance from the ones place: the hundreds 7 is 7 x 100 = 700, and the thousandths 7 is 7 x 0.001 = 0.007. Mirror places across the ones place trade in opposite directions - they never share a value.",
  },
];
