// Lesson G2U01 L3 - transcribed from curriculum/content/G2U01-place-value-1000.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U01L3_GOAL =
  "I can build numbers from parts, and I know zero holds a place when a part is missing.";

export const G2U01L3_VOCAB = [
  { term: "Placeholder", def: "a digit that holds a place so the other digits stay in the right places." },
  { term: "Zero", def: "the digit 0. As a placeholder, it says \"none of this place, but the place is still there.\"" },
  { term: "Part", def: "one piece of a pulled-apart number, like the 400 in 400 + 30 + 7." },
  { term: "Build", def: "to put parts together in their places to make one number." },
];

export const G2U01L3_TEACHING = {
  workedExample:
    "Build 405 from blocks. Step 1 (count each kind): 405 needs 4 flats, 0 rods, and 5 cubes. Step 2 (the empty place): there are no rods, but the tens place is still there. The digit 0 holds it. Step 3 (why it matters): if the 0 is dropped, the number reads 45 - a different number. 405 is four hundred five; 45 is forty-five. Say it plainly: zero is a working digit. It holds an empty place so every other digit keeps its value.",
  selfExplanation: {
    prompt: "405 and 45 are different numbers because...",
    choices: [
      "The 0 holds the tens place, so the 4 stays worth 400.",
      "The digits are the same, so the numbers are the same",
      "The 5 moved to a bigger place in 405",
    ],
    answer: "The 0 holds the tens place, so the 4 stays worth 400.",
  },
  paired: "How many ten rods are used to build 603? -> 0 (603 has 0 tens; the 0 holds the tens place)",
  faded:
    "\"To build 708: 7 flats, ___ rods, 8 cubes\" -> 0",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "405",
      highlightPlace: "tens",
      caption: "405: 4 hundreds, 0 tens, 5 ones. The 0 holds the tens place — drop it and the number reads 45, a different number.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "603",
      highlightPlace: "tens",
      caption: "603 has 0 tens. The 0 is a working digit: it holds the tens place.",
    } satisfies VisualSpec,
  },
};

export const G2U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many ten rods are used to build 503?",
    answer: "0",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "503",
      highlightPlace: "tens",
      caption: "Building 503: the tens place is empty — 0 rods.",
    },
    hints: [
      "Which digit of 503 counts the rods?",
      "Rods are tens. Look at the tens place of 503: the digit there is 0, and zero means none of that place.",
      "The tens digit itself is the rod count - read it and answer.",
    ],
    wrongFeedback: "Rods are tens. The tens digit of 503 is 0, and zero means none of that place: 0 rods.",
  },
  {
    n: 2, type: "short",
    question: "Write as one number: 400 + 0 + 7.",
    answer: "407",
    hints: [
      "Which part fills the tens place?",
      "The parts are 4 hundreds, 0 tens, 7 ones. The zero still takes its place in the numeral.",
      "Write the digits in order: 4, then 0, then 7.",
    ],
    wrongFeedback: "The zero still takes its place: 4 hundreds, 0 tens, 7 ones build 407.",
  },
  {
    n: 3, type: "mc",
    question: "Which number has a zero in the tens place?",
    choices: ["720", "207", "270", "712"], answer: "207",
    hints: [
      "The tens place is the middle digit. What must the middle digit be?",
      "Read the middle digits: 2, 0, 7, 1. Only one number has 0 in the middle.",
      "Choose the number whose digits are __, 0, __.",
    ],
    wrongFeedback: "The tens place is the middle digit. Only 207 has 0 in the middle.",
  },
  {
    n: 4, type: "short",
    question: "Write the number: 6 hundreds + 3 ones.",
    answer: "603",
    hints: [
      "Which place has no part named?",
      "The tens place is missing, so zero holds it: 6 hundreds, 0 tens, 3 ones.",
      "Write the digits in place order, with 0 in the middle.",
    ],
    wrongFeedback: "No tens are named, so zero holds the tens place: 6 hundreds, 0 tens, 3 ones build 603.",
  },
  {
    n: 5, type: "short",
    question: "Tom builds 450 with blocks. How many one cubes does he use?",
    answer: "0",
    hints: [
      "Cubes are ones. Which digit of 450 counts the ones?",
      "Read the ones place of 450: the digit is 0, so there are no loose cubes - 450 is 45 whole rods.",
      "The ones digit is the cube count - say it.",
    ],
    wrongFeedback: "Cubes are ones. The ones digit of 450 is 0, so Tom uses 0 one cubes.",
  },
  {
    n: 6, type: "short",
    question: "Build the number from these parts: 9 + 60 + 200.",
    answer: "269",
    hints: [
      "First sort the parts: which one is the hundreds part?",
      "200 fills hundreds, 60 fills tens, 9 fills ones. In place order the digits are 2, 6, 9.",
      "Write the three digits in place order to build the number.",
    ],
    wrongFeedback: "Sort the parts into their places first: 200 fills hundreds, 60 fills tens, 9 fills ones. The number is 269.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is built from the parts 500 + 4?",
    choices: ["54", "540", "504", "450"], answer: "504",
    hints: [
      "The parts name hundreds and ones. What holds the tens place?",
      "5 hundreds, no tens, 4 ones - zero holds the middle: digits 5, 0, 4.",
      "Find the numeral with 5, then 0, then 4.",
    ],
    wrongFeedback: "The parts name hundreds and ones only, so zero holds the tens place: digits 5, 0, 4 make 504.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"609 and 69 are the same number, because both are made of 6 and 9.\" Is Sam right? Which number is greater?",
    answer: "609", accept: ["No, 609", "No - 609 is greater than 69"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["609", "69"],
      caption: "609 and 69 side by side: 609 has a hundreds place; 69 does not. They are not the same number.",
    },
    hints: [
      "In 609, what is the 6 worth? What is it worth in 69?",
      "Picture the blocks: 609 is 6 flats, no rods, 9 cubes. 69 is 6 rods and 9 cubes. Flats and rods are worth different amounts.",
      "Compare the two builds - 6 hundreds against 6 tens - then judge Sam's claim.",
    ],
    wrongFeedback:
      "The zero is doing a job - it holds the tens place so the 6 stays in the hundreds place. Take the zero away and the 6 falls to the tens place.",
  },
  {
    n: 9, type: "short",
    question: "A puzzle score shows 8 hundreds, 0 tens, and 8 ones. What is the score?",
    answer: "808",
    hints: [
      "The three parts fill the three places in order. What digit holds the middle?",
      "Hundreds digit 8, tens digit 0, ones digit 8.",
      "Write the digits in place order: 8, then 0, then 8.",
    ],
    wrongFeedback: "Fill the places in order, and let zero hold the middle: 8 hundreds, 0 tens, 8 ones build 808.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write as one number: 6 hundreds + 0 tens + 2 ones.",
    answer: "602",
    hints: [
      "Each part fills one place. Which digit is given for the tens place?",
      "Line the parts up: 6 flats, 0 rods, 2 cubes - digits 6, 0, 2.",
      "Write the digits in place order to build the number.",
    ],
    wrongFeedback: "Stop and compare the places: the tens part is 0, but the 0 must still be written, or the 6 falls out of the hundreds place. The numeral is 602.",
  },
];
