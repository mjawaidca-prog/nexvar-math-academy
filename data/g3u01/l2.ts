// Lesson G3U01 L2 - transcribed from curriculum/content/G3U01-place-value.md
import type { PracticeItem } from "../u04";
import type { G3U01LessonData } from "./index";

export const G3U01L2_GOAL =
  "I can find the value of any digit in a number to 100,000 — including a zero — and write a number in expanded form.";

export const G3U01L2_VOCAB = [
  { term: "Value of a digit", def: "what a digit is worth in a number: the 4 in 47,306 is worth 40,000." },
  { term: "Expanded form", def: "a number written as the sum of the values of its digits: 47,306 = 40,000 + 7,000 + 300 + 6." },
  { term: "Placeholder", def: "a job the digit 0 does: in 47,306 the 0 holds the tens place so the other digits keep their places. It adds nothing, but the number would change without it." },
];

export const G3U01L2_TEACHING: G3U01LessonData["teaching"] = {
  workedExample:
    "Find the value of each digit in 47,306. Step 1 (place by place): 4 -> ten-thousands -> 40,000. 7 -> thousands -> 7,000. 3 -> hundreds -> 300. 0 -> tens -> 0. 6 -> ones -> 6. Step 2 (expanded form): 47,306 = 40,000 + 7,000 + 300 + 6. The 0 adds no addend — but cross it out and the number collapses to 4,736, a different number. Zero is a placeholder: it holds the tens place. Step 3 (check): 40,000 + 7,000 + 300 + 6 = 47,306.",
  selfExplanation: {
    prompt: "The 0 in 47,306 has value 0, but it still matters because...",
    choices: [
      "Without it, the 3 would slide into the tens place and the number would change",
      "The 0 is worth 10, because it sits in the tens place",
    ],
    answer: "Without it, the 3 would slide into the tens place and the number would change",
  },
  paired: "What is the value of the digit 9 in 29,058? -> 9,000 (thousands place: 9 x 1,000)",
  faded:
    "\"In 51,240, the 1 is in the thousands place, so its value is 1 x 1,000 = ___\" -> 1,000",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "47,306",
      highlightPlace: "tens",
      showExpanded: true,
      caption: "The 0 adds nothing to the sum — but it holds the tens place. Cross it out and 47,306 collapses to 4,736.",
    },
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "29,058",
      highlightPlace: "thousands",
      caption: "9 × 1,000 = 9,000.",
    },
  },
};

export const G3U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the value of the digit 2 in 62,419?",
    answer: "2,000", accept: ["2000"],
    hints: [
      "Count in from the right: ones, tens, hundreds — where does the 2 land?",
      "The 2 is in the thousands column. Value = digit x place.",
      "Write 2 x 1,000.",
    ],
    wrongFeedback:
      "Count in from the right: the 2 is the fourth digit, in the thousands place. A digit's value is digit times place — 2 x 1,000. Naming the bare digit, or a neighbour's place, gives the wrong value.",
  },
  {
    n: 2, type: "short",
    question: "What is the value of the digit 0 in the hundreds place of 38,045?",
    answer: "0",
    hints: [
      "The value is the digit times the place. What is 0 times anything?",
      "0 x 100 = 0 — the digit adds nothing. But ask: if the 0 vanished, would 38,045 stay the same number?",
      "Write the value: zero — and remember it still holds the hundreds place.",
    ],
    wrongFeedback:
      "Zero times any place is still zero: 0 x 100 = 0. The 0 adds nothing — but it is not useless: it holds the hundreds place so the 8 stays worth 8,000.",
  },
  {
    n: 3, type: "mc",
    question: "In which number does the digit 6 have a value of 600?",
    choices: ["6,421", "26,048", "31,625", "60,317"], answer: "31,625",
    hints: [
      "A value of 600 means the 6 stands in which place?",
      "Check each 6: A -> thousands, B -> thousands, D -> ten-thousands. Only one 6 sits in the hundreds column.",
      "In C the digits from the right are 5, 2, 6 — the third digit is the 6: hundreds.",
    ],
    wrongFeedback:
      "A value of 600 means the 6 must stand in the hundreds place. In 6,421 and 26,048 the 6 is worth 6,000, and in 60,317 it is worth 60,000. Only 31,625 puts the 6 in hundreds.",
  },
  {
    n: 4, type: "short",
    question: "Write 53,070 in expanded form.",
    answer: "50,000 + 3,000 + 70", accept: ["50000 + 3000 + 70"],
    hints: [
      "Go digit by digit from the left — what is each digit worth?",
      "5 -> 50,000; 3 -> 3,000; 0 -> nothing to add; 7 -> 70; 0 -> nothing to add.",
      "Write the three non-zero values as a sum, biggest first.",
    ],
    wrongFeedback:
      "Expanded form adds the value of every non-zero digit: 5 -> 50,000, 3 -> 3,000, 7 -> 70. The zeros add nothing, so they get no addend — but leave out the 70 and the sum no longer rebuilds 53,070.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "53,070",
      showExpanded: true,
      caption: "53,070 = 50,000 + 3,000 + 0 + 70 + 0. The zeros hold the hundreds and ones places.",
    },
  },
  {
    n: 5, type: "short",
    question: "A number has 7 ten-thousands and 4 ones. All the other digits are 0. What is the number?",
    answer: "70,004", accept: ["70004"],
    hints: [
      "Lay out five columns: ten-thousands, thousands, hundreds, tens, ones. Which two columns get a digit?",
      "7 in the ten-thousands column, 4 in the ones column, 0 in every column between.",
      "Read the columns left to right as one number, with a comma after the ten-thousands digit.",
    ],
    wrongFeedback:
      "Build all five places in order: ten-thousands 7, then thousands, hundreds and tens are all 0, then ones 4. Dropping a zero changes the number — 7,004 and 70,004 are not the same number.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "70,004",
      caption: "7 ten-thousands and 4 ones — every other place is a zero holding its spot.",
    },
  },
  {
    n: 6, type: "short",
    question: "What is the value of the digit 8 in 18,263?",
    answer: "8,000", accept: ["8000"],
    hints: [
      "The 8 is the second digit of a five-digit number. Count places from the right to check its column.",
      "From the right: 3, 6, 2, 8 — the fourth digit is the thousands column.",
      "Write 8 x 1,000.",
    ],
    wrongFeedback:
      "Count the 8's place from the right: ones, tens, hundreds, thousands. It stands in the thousands place, so it is worth 8 x 1,000 = 8,000 — being the second digit from the left does not make it tens or hundreds.",
  },
  {
    n: 7, type: "mc",
    question: "The value of the 5 in 52,000 is how many times the value of the 5 in 2,500?",
    choices: ["10 times", "100 times", "2 times", "1,000 times"], answer: "100 times",
    hints: [
      "Find each value first: the 5 in 52,000 is worth what? The 5 in 2,500 is worth what?",
      "50,000 and 500. The first 5 sits two places further left, and each place left multiplies by 10.",
      "Two steps of x10: 10 x 10 — choose that product.",
    ],
    wrongFeedback:
      "Find both values first: 50,000 and 500. The first 5 sits two places further left, and each place multiplies the value by 10 — two places means 10 x 10 = 100 times, not 10 times.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo wrote: \"The value of the 3 in 13,502 is 30,000.\" Find Leo's mistake and give the correct value of the 3.",
    answer: "3,000", accept: ["3000", "30,000 would need the 3 in the ten-thousands place, but in 13,502 the 3 is in the thousands place (the 1 is in ten-thousands). The correct value is 3 x 1,000 = 3,000."],
    hints: [
      "Read 13,502 aloud in parts: thirteen thousand — which digit is doing the \"ten-thousand\" work?",
      "The first digit, 1, is the ten-thousands digit. The 3 stands one place to its right.",
      "Write the 3's value: digit x thousands place.",
    ],
    wrongFeedback:
      "Count the digits first. Five digits reach only as far as ten-thousands — the 1 in 13,502 is the ten-thousands digit, so the 3 beside it is thousands: 3,000.",
  },
  {
    n: 9, type: "short",
    question: "Sara's number has a 9 worth 90,000 and a 2 worth 20. All the other digits are 0. Write Sara's number.",
    answer: "90,020", accept: ["90020"],
    hints: [
      "Worth 90,000 means the 9 stands in which place? Worth 20 means the 2 stands in which place?",
      "Ten-thousands column: 9. Tens column: 2. Zeros everywhere else.",
      "Read the five columns left to right as one number.",
    ],
    wrongFeedback:
      "Worth 90,000 puts the 9 in the ten-thousands place; worth 20 puts the 2 in the tens place. Every other place is 0 — including the ones place, so the number ends in 0: 90,020.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In 66,066: (a) what is the value of the 6 in the ten-thousands place? (b) what is the value of the 6 in the tens place?",
    answer: "(a) 60,000 (b) 60", accept: ["60000; 60", "60,000 and 60"],
    hints: [
      "Find each 6: one is the first digit; the other is the fourth digit. Name each one's place.",
      "First digit of five -> ten-thousands. Fourth digit -> tens. The same digit, three places apart.",
      "(a) 6 x 10,000. (b) 6 x 10. Write both products — they must not match.",
    ],
    wrongFeedback:
      "Same digit, different places, different values. The first 6 stands in ten-thousands (6 x 10,000 = 60,000); the fourth digit stands in tens (6 x 10 = 60). The two answers must not match.",
  },
];
