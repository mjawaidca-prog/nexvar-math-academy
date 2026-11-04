// Lesson G4U01 L2 - transcribed from curriculum/content/G4U01-place-value-decimals.md
import type { PracticeItem } from "../u04";

export const G4U01L2_GOAL =
  "I can say what each digit in a number is worth, write a number in expanded form, and build (compose) the same number in more than one way.";

export const G4U01L2_VOCAB = [
  { term: "Value of a digit", def: "how much a digit is worth in its place (the 3 in 3,000 is worth 3,000)." },
  { term: "Expanded form", def: "a number written as the sum of the values of its digits: 4,382 = 4,000 + 300 + 80 + 2." },
  { term: "Compose", def: "to build a number by putting parts together; the parts can be regrouped and the number stays the same." },
];

export const G4U01L2_TEACHING = {
  workedExample:
    "Write 4,382.56 in expanded form. Read the chart, digit by digit: 4 thousands = 4,000; 3 hundreds = 300; 8 tens = 80; 2 ones = 2; 5 tenths = 0.5; 6 hundredths = 0.06. Expanded form: 4,000 + 300 + 80 + 2 + 0.5 + 0.06. Check: adding the parts back gives 4,382.56.",
  selfExplanation: {
    prompt: "In expanded form, the 8 in 4,382.56 is written as 80 because...",
    choices: [
      "The 8 sits in the tens place, so it is worth 8 tens",
      "8 is always written as 80",
    ],
    answer: "The 8 sits in the tens place, so it is worth 8 tens",
  },
  paired: "Write 7,045.3 in expanded form -> 7,000 + 40 + 5 + 0.3 (the tens digit is 4 -> 40; there are 0 hundreds, so no hundreds part is written).",
  faded:
    "\"9,260.14 in expanded form: 9,000 + 200 + ___ + 0.1 + 0.04\" -> 60",
};

export const G4U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the value of the digit 7 in 7,205?",
    answer: "7,000", accept: ["7000"],
    hints: [
      "Which place is the first digit of 7,205 sitting in?",
      "Chart: thousands | hundreds | tens | ones - the 7 leads, with three digits after it.",
      "A leading digit with three digits after it is worth 7 copies of 1,000.",
    ],
    wrongFeedback:
      "The 7 is the first digit - the thousands place. A digit's value is the digit times its place: 7 x 1,000.",
  },
  {
    n: 2, type: "short",
    question: "Write this number: 30,000 + 4,000 + 500 + 60 + 2 + 0.3",
    answer: "34,562.3", accept: ["34562.3"],
    hints: [
      "Which part is the biggest? Start there.",
      "Chart each part into its place: 3, 4, 5, 6, 2, then point, then 3.",
      "Read the chart left to right, putting a comma after the thousands group.",
    ],
    wrongFeedback:
      "Line the parts up by place: 30,000 (ten thousands), 4,000 (thousands), 500 (hundreds), 60 (tens), 2 (ones), 0.3 (tenths). No hundredths part means the hundredths digit is 0 - and it is not written after a tenths-only decimal.",
  },
  {
    n: 3, type: "mc",
    question: "Which expanded form is correct for 5,068.4?",
    choices: ["5,000 + 60 + 8 + 0.4", "5,000 + 600 + 8 + 0.4", "5,000 + 60 + 80 + 0.4", "5,000 + 6 + 80 + 0.4"], answer: "5,000 + 60 + 8 + 0.4",
    hints: [
      "Say each digit of 5,068.4 with its place name, in order.",
      "The digits are 5, 0, 6, 8, then 4 tenths. The 0 hundreds writes nothing.",
      "Match your list to the choices: thousands part 5,000, then skip hundreds, then the tens part, then ones, then 0.4.",
    ],
    wrongFeedback:
      "Read the digits of 5,068.4 one at a time: 5 thousands, 0 hundreds, 6 TENS, 8 ones, 4 tenths. B gives the 6 six hundred; C and D invent tens and ones that are not there.",
  },
  {
    n: 4, type: "short",
    question: "Fill in: 0.47 = ___ tenths + ___ hundredths. (Use the way with no trading.)",
    answer: "4 tenths + 7 hundredths", accept: ["4 tenths and 7 hundredths", "4; 7"],
    hints: [
      "Which digit of 0.47 is in the tenths place?",
      "Chart: 0 ones, then tenths digit 4, hundredths digit 7.",
      "The two counts are the two digits themselves, in order.",
    ],
    wrongFeedback:
      "The first decimal digit IS the tenths count, and the second IS the hundredths count: 0.47 reads straight off the chart as 4 tenths and 7 hundredths.",
  },
  {
    n: 5, type: "short",
    question: "A video game score is 12,406 points. Write the value of the digit 2 and the value of the digit 4.",
    answer: "The 2 is worth 2,000; the 4 is worth 400", accept: ["2,000; 400", "2000 and 400"],
    hints: [
      "Put 12,406 on the chart and label every place.",
      "The 2 is the second digit from the left; the 4 is the third.",
      "Second digit of a five-digit number is thousands; third is hundreds. Multiply each digit by its place.",
    ],
    wrongFeedback:
      "Chart 12,406: 1 ten thousands, 2 thousands, 4 hundreds, 0 tens, 6 ones. The hundreds digit is the 4 - not the tens.",
  },
  {
    n: 6, type: "short",
    question: "Compose this number: 6 hundred thousands + 3 thousands + 8 tens + 5 ones + 9 hundredths.",
    answer: "603,085.09", accept: ["603085.09"],
    hints: [
      "List every place from hundred thousands down to hundredths. Which ones get no part?",
      "Digits: 6, then (ten thousands: none), 3, (hundreds: none), 8, 5, point, (tenths: none), 9.",
      "Fill the empty places with 0 and group by threes: 603,085, then the decimal part.",
    ],
    wrongFeedback:
      "Places with no part named are zeros: there are no ten thousands and no hundreds, and no tenths. Missing places must still be written.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is 400,000 + 20,000 + 900 + 30 + 5?",
    choices: ["420,935", "429,350", "420,395", "42,935"], answer: "420,935",
    hints: [
      "What is the biggest part? How many digits will the answer have?",
      "Add stepwise: 420,000, then 420,900, then 420,930.",
      "One more part of 5 ones remains to add to 420,930.",
    ],
    wrongFeedback:
      "Add the parts in order: 400,000 + 20,000 = 420,000; + 900 = 420,900; + 30 = 420,930; + 5 = 420,935. D is missing a whole place - it only has five digits.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar writes 7,304.2 in expanded form as 7,000 + 300 + 40 + 0.2. Find Omar's mistake and write the correct expanded form.",
    answer: "7,000 + 300 + 4 + 0.2", accept: ["Omar's mistake: the digit 4 is in the ONES place, so it is worth 4, not 40. Correct expanded form: 7,000 + 300 + 4 + 0.2.", "7,000 + 300 + 0 + 4 + 0.2"],
    hints: [
      "Add Omar's parts: do they make 7,304.2 or a different number?",
      "Omar's parts add to 7,340.2 - too big by 36. Which part is too big?",
      "Chart 7,304.2: thousands 7, hundreds 3, tens 0, ones 4, tenths 2. Rewrite the parts from the chart.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Maya composes a number using 5 thousands, 12 hundreds, 3 tens and 4 ones. What number did she make?",
    answer: "6,234", accept: ["6234"],
    hints: [
      "Which part is too big for its place?",
      "Trade: 12 hundreds = 1 thousand + 2 hundreds. Add the traded thousand to the 5 thousands.",
      "Now write thousands, hundreds, tens, ones in order.",
    ],
    wrongFeedback:
      "12 hundreds cannot sit in one place. Trade 10 hundreds for 1 thousand: 5 + 1 = 6 thousands, and 2 hundreds remain: 6,234.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A number has 8 ten-thousands, 14 hundreds, 6 tens, 2 ones, 5 tenths and 13 hundredths. Write the number.",
    answer: "81,462.63", accept: ["81462.63"],
    hints: [
      "Which two parts are too big for their places?",
      "Trade 14 hundreds into thousands and hundreds. Trade 13 hundredths into tenths and hundredths.",
      "After both trades: 81 thousands, 4 hundreds, 6 tens, 2 ones, 6 tenths, 3 hundredths. Write it.",
    ],
    wrongFeedback:
      "Two parts need trading: 14 hundreds = 1 thousand + 4 hundreds, so thousands become 80,000 + 1,000 = 81,000. And 13 hundredths = 1 tenth + 3 hundredths, so tenths become 5 + 1 = 6: the decimal part is 0.63.",
  },
];
