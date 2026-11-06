// Lesson G3U01 L1 - transcribed from curriculum/content/G3U01-place-value.md
import type { PracticeItem } from "../u04";
import type { G3U01LessonData } from "./index";

export const G3U01L1_GOAL =
  "I can read numbers to 100,000, name each place up to hundred-thousands, and explain that each place is worth 10 times the place to its right.";

export const G3U01L1_VOCAB = [
  { term: "Digit", def: "one of the symbols 0-9 used to write a number. A digit gets its value from where it sits." },
  { term: "Place value", def: "the value a digit has because of its position: in 63,245 the 6 sits in the ten-thousands place, so it is worth 60,000." },
  { term: "Ten-thousands", def: "the place worth 10,000. It sits one step left of the thousands place." },
  { term: "Hundred-thousands", def: "the place worth 100,000. Only the number 100,000 itself reaches it in Grade 3." },
];

export const G3U01L1_TEACHING: G3U01LessonData["teaching"] = {
  workedExample:
    "Read and take apart 63,245. Step 1 (read the parts): the comma splits the number into 63 thousand and 245. Say: \"sixty-three thousand, two hundred forty-five.\" Step 2 (name each digit's value): 6 -> 60,000; 3 -> 3,000; 2 -> 200; 4 -> 40; 5 -> 5. Step 3 (the pattern): the ten-thousands place is worth 10 times the thousands place: 10 x 1,000 = 10,000. Every place is worth 10 times the place to its right. Say it plainly: a digit's value is the digit times the value of its place. Place first, digit second.",
  selfExplanation: {
    prompt: "The ten-thousands place is worth 10,000 because...",
    choices: [
      "It is 10 times the thousands place, and 10 x 1,000 = 10,000",
      "You get it by adding a zero to 1,000",
    ],
    answer: "It is 10 times the thousands place, and 10 x 1,000 = 10,000",
  },
  paired: "In 28,431, what is the value of the digit 2? -> 20,000 (ten-thousands place: 2 x 10,000)",
  faded:
    "\"In 47,000, the 7 is in the thousands place, so its value is 7 x 1,000 = ___\" -> 7,000",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "63,245",
      highlightPlace: "tenThousands",
      showExpanded: true,
      caption: "Place first, digit second: the 6 sits in the ten-thousands place, so it is worth 60,000.",
    },
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "28,431",
      highlightPlace: "tenThousands",
      caption: "The 2 is in the ten-thousands place: 2 × 10,000 = 20,000.",
    },
  },
};

export const G3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 84,209, which place is the digit 8 in?",
    answer: "The ten-thousands place", accept: ["ten-thousands place", "ten thousands place", "ten-thousands", "ten thousands"],
    hints: [
      "Count the places from the right: ones, tens, hundreds, thousands, then where does the 8 land?",
      "On the chart the five columns are ones | tens | hundreds | thousands | ten-thousands, and the 8 is in the last column.",
      "Name the column the 8 stands in, starting with \"ten-\".",
    ],
    wrongFeedback:
      "Count the digits before naming the place. 84,209 has five digits, so its first digit stands in the ten-thousands place — the thousands place is the 4, one step to the right of the 8.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "84,209",
      highlightPlace: "tenThousands",
      caption: "Count in from the right: the 8 stands in the last column — ten-thousands.",
    },
  },
  {
    n: 2, type: "short",
    question: "What is the value of the digit 5 in 35,716?",
    answer: "5,000", accept: ["5000"],
    hints: [
      "Which place holds the 5 — count in from the right.",
      "The 5 is in the thousands column. A digit's value is the digit times the value of its place.",
      "Write 5 x 1,000.",
    ],
    wrongFeedback:
      "A digit's value is the digit times the value of its place. The 5 in 35,716 stands in the thousands place, so its value is 5 x 1,000 — not the bare digit 5, and not 50,000.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "35,716",
      highlightPlace: "thousands",
      caption: "The 5 is in the thousands column: 5 × 1,000 = 5,000.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 4 in the ten-thousands place?",
    choices: ["4,318", "46,205", "5,426", "90,004"], answer: "46,205",
    hints: [
      "The ten-thousands place is the fifth column from the right — which numbers even have five digits?",
      "A and C have only four digits, so their 4s sit in the thousands place. D's 4 is in the ones place.",
      "Check B digit by digit from the right: 5, 0, 2, 6, 4 — the fifth digit is the 4.",
    ],
    wrongFeedback:
      "Check where the 4 actually stands in each number. In 4,318 the 4 is in the thousands place, in 5,426 it is in the hundreds place, and in 90,004 it is in the ones place. Only in 46,205 is the 4 the fifth digit — ten-thousands.",
  },
  {
    n: 4, type: "short",
    question: "Write the number that is 10 times as great as 7,000.",
    answer: "70,000", accept: ["70000"],
    hints: [
      "10 times as great means the 7 thousands moves to a place worth 10 times as much. Which place is that?",
      "One place to the left of thousands is ten-thousands. A 7 in the ten-thousands place is worth 7 × 10,000.",
      "7 × 10,000 = 70,000. Write 70,000 — the 7 in the ten-thousands place, with zeros holding the thousands, hundreds, tens and ones places.",
    ],
    wrongFeedback:
      "Ten times as great moves the 7 to a place worth ten times as much: thousands becomes ten-thousands, and 7,000 grows to 70,000. The 7 itself changes place — the zeros just hold the places it leaves behind.",
  },
  {
    n: 5, type: "short",
    question: "A town has 42,000 people. How many thousands is that?",
    answer: "42 thousands", accept: ["42", "42 thousand"],
    hints: [
      "Counting thousands means: how many groups of 1,000 fit in 42,000?",
      "The number itself tells you — read the part before the comma as a count of thousands.",
      "42,000 ÷ 1,000 — write the count.",
    ],
    wrongFeedback:
      "Counting thousands means counting groups of 1,000. The part of the number before the comma already does that count: 42,000 is 42 thousands, not 42,000 thousands.",
  },
  {
    n: 6, type: "short",
    question: "How many hundreds are in 5,000 altogether?",
    answer: "50 hundreds", accept: ["50", "50 hundred"],
    hints: [
      "How many hundreds fit in one thousand?",
      "One thousand is 10 hundreds, and there are 5 thousands.",
      "Multiply: 5 x 10 hundreds.",
    ],
    wrongFeedback:
      "Each thousand is 10 hundreds, and 5,000 holds 5 thousands: 5 x 10 = 50 hundreds. The answer counts hundreds, so it is bigger than 5, not smaller.",
  },
  {
    n: 7, type: "mc",
    question: "What is the value of the digit 9 in 91,340?",
    choices: ["900", "9,000", "90,000", "90"], answer: "90,000",
    hints: [
      "Find the 9 first: it is the first digit of a five-digit number. What place is that?",
      "The first of five digits is the ten-thousands place, worth 10,000 each.",
      "Compute 9 x 10,000 and match it to an option.",
    ],
    wrongFeedback:
      "The 9 is the first digit of a five-digit number, so it stands in the ten-thousands place and is worth 9 x 10,000. 9,000 would be its value one place further right, in thousands.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia wrote: \"The 5 in 52,608 is worth 5,000, because 5 is in the thousands family.\" Find Mia's mistake and give the correct value of the 5.",
    answer: "50,000", accept: ["50000", "The 5 is not in the thousands place — it is one place further left, in the ten-thousands place. Its value is 5 x 10,000 = 50,000, not 5,000."],
    hints: [
      "Count the digits in 52,608 and count the 5's place in from the right — is it fourth or fifth?",
      "Five digits means the first digit stands in ten-thousands. The thousands digit is the 2.",
      "Write the 5's value as digit x place: 5 x 10,000.",
    ],
    wrongFeedback:
      "Count the columns, don't guess the family. In 52,608 the digits from the right are ones, tens, hundreds, thousands, ten-thousands — the 5 is fifth, so it is worth 50,000.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "52,608",
      highlightPlace: "tenThousands",
      caption: "Careful — the 5 is one column further left than Mia thought: it is worth 50,000.",
    },
  },
  {
    n: 9, type: "short",
    question: "A box holds 64,000 paper clips. How many thousands is that in all?",
    answer: "64 thousands", accept: ["64", "64 thousand"],
    hints: [
      "Same question as the town problem: how many groups of 1,000 make 64,000?",
      "Read the part before the comma — it counts the thousands directly.",
      "Write the count: 64,000 ÷ 1,000.",
    ],
    wrongFeedback:
      "Read the number in two parts: 64 thousand and 0. The part before the comma counts the thousands directly — 64,000 is 64 thousands.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) What is the value of the digit 3 in 30,000? (b) The thousands place is worth 1,000. What is the ten-thousands place worth, and how do you know?",
    answer: "(a) 30,000 (b) 10,000", accept: ["30000; 10000", "30,000 and 10,000", "(a) 30,000. (b) 10,000 — each place is worth 10 times the place to its right, and 10 x 1,000 = 10,000"],
    hints: [
      "For (a), the 3 stands in which place? For (b), the ten-thousands place is one step left of thousands — what does one step left do to a place's value?",
      "(a) 3 x 10,000. (b) Multiply the thousands value by 10.",
      "Write both answers: (a) 3 x 10,000; (b) 10 x 1,000, and finish each product.",
    ],
    wrongFeedback:
      "Part (a): the 3 stands in the ten-thousands place, so it is worth 3 x 10,000 = 30,000, not 3,000. Part (b): each place is worth 10 times the place to its right, so the ten-thousands place is worth 10 x 1,000 = 10,000.",
  },
];
