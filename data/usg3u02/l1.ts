// Lesson USG3U02 L1 - US G3 multiply by multiples of 10 (CCSS 3.NBT.A.3)
import type { PracticeItem } from "../u04";
import type { USG3U02LessonData } from "./index";

export const USG3U02L1_GOAL =
  "I can multiply a one-digit number by a multiple of 10 (10 to 90) by thinking in tens: 6 x 40 is 6 x 4 tens.";

export const USG3U02L1_VOCAB = [
  { term: "Multiple of 10", def: "a number you get by counting by tens: 10, 20, 30, up to 90 in this lesson." },
  { term: "Place value", def: "the value of a digit from its place: in 40, the 4 stands for 4 tens." },
  { term: "Tens", def: "groups of ten. 40 is 4 tens, and 24 tens is 240." },
  { term: "Product", def: "the answer to a multiplication." },
];

export const USG3U02L1_TEACHING: USG3U02LessonData["teaching"] = {
  workedExample:
    "Compute 6 x 40. Step 1 (rename with place value): 40 is 4 tens, so 6 x 40 is 6 x 4 tens. Step 2 (multiply the tens count): 6 x 4 = 24, so we have 24 tens. Step 3 (rename back): 24 tens is 240. So 6 x 40 = 240. The strategy works for every multiple of 10: multiply the one-digit number by the tens digit, then say the answer in tens and write it as a whole number.",
  selfExplanation: {
    prompt: "In 6 x 40 = 240, where does the 24 in 240 come from?",
    choices: [
      "6 x 4 tens makes 24 tens",
      "40 has a zero, so a zero was copied",
      "6 plus 4 plus all the zeros in both factors added together make twenty-four",
    ],
    answer: "6 x 4 tens makes 24 tens",
  },
  paired:
    "Compute 4 x 30 the same way: 30 is 3 tens, 4 x 3 tens = 12 tens. Write 12 tens as a number. -> 120",
  faded:
    "\"5 x 20: 20 is 2 tens, 5 x 2 tens = ___ tens = ___.\" -> 10 tens; 100",
};

export const USG3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 3 x 20.",
    answer: "60", accept: ["60"],
    hints: ["20 is 2 tens. Multiply 3 by the tens count first.", "3 x 2 tens = 6 tens.", "6 tens is written 60."],
    wrongFeedback: "Think in tens: 3 x 2 tens = 6 tens = 60.",
  },
  {
    n: 2, type: "short",
    question: "Compute 7 x 10.",
    answer: "70", accept: ["70"],
    hints: ["10 is 1 ten. Multiply 7 by 1 ten.", "7 x 1 ten = 7 tens.", "7 tens is written 70."],
    wrongFeedback: "7 x 1 ten = 7 tens = 70.",
  },
  {
    n: 3, type: "mc",
    question: "What is 4 x 50?",
    choices: ["200", "20", "450", "54"], answer: "200",
    hints: ["50 is 5 tens. Multiply the tens count by 4.", "4 x 5 tens = 20 tens.", "20 tens written as a number is 200."],
    wrongFeedback: "4 x 5 tens = 20 tens = 200. The answer 20 forgot to rename the tens, and 54 added the factors.",
  },
  {
    n: 4, type: "short",
    question: "Compute 8 x 30.",
    answer: "240", accept: ["240"],
    hints: ["30 is 3 tens.", "8 x 3 tens = 24 tens.", "24 tens is written 240."],
    wrongFeedback: "8 x 3 tens = 24 tens = 240.",
  },
  {
    n: 5, type: "short",
    question: "A pack holds 20 pencils. How many pencils are in 9 packs?",
    answer: "180", accept: ["180 pencils"],
    hints: ["This is 9 x 20. Think of 20 as 2 tens.", "9 x 2 tens = 18 tens.", "18 tens is 180."],
    wrongFeedback: "9 packs of 20 is 9 x 2 tens = 18 tens = 180 pencils.",
  },
  {
    n: 6, type: "mc",
    question: "Which product equals 5 x 60?",
    choices: ["300", "30", "65", "560"], answer: "300",
    hints: ["60 is 6 tens. Multiply 5 by the tens count.", "5 x 6 tens = 30 tens.", "30 tens is written 300."],
    wrongFeedback: "5 x 6 tens = 30 tens = 300.",
  },
  {
    n: 7, type: "short",
    question: "Fill in the missing factor: ___ x 30 = 150.",
    answer: "5", accept: ["5"],
    hints: ["Think in tens: ___ x 3 tens = 15 tens.", "What times 3 makes 15?", "The missing factor times 3 tens gives 15 tens."],
    wrongFeedback: "150 is 15 tens. 15 tens divided into groups of 3 tens gives 5 groups, so the missing factor is 5. Check: 5 x 30 = 150.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava says 4 x 40 = 1600 because she added two zeros to 4 x 4. Find Ava's mistake: what is the correct product of 4 x 40?",
    answer: "160", accept: ["160"],
    hints: [
      "40 is 4 tens - there is only one ten-factor here, not two.",
      "4 x 4 tens = 16 tens.",
      "Write 16 tens as a number.",
    ],
    wrongFeedback:
      "40 is a single multiple of 10, so the answer is in tens, not hundreds: 4 x 4 tens = 16 tens = 160. Ava counted the zero twice.",
  },
  {
    n: 9, type: "short",
    question: "Compute 2 x 90.",
    answer: "180", accept: ["180"],
    hints: ["90 is 9 tens.", "2 x 9 tens = 18 tens.", "18 tens is written 180."],
    wrongFeedback: "2 x 9 tens = 18 tens = 180.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Compute 7 x 60. Write the product.",
    answer: "420", accept: ["420"],
    hints: ["60 is 6 tens.", "7 x 6 tens = 42 tens.", "42 tens is written 420."],
    wrongFeedback: "7 x 6 tens = 42 tens = 420.",
  },
];
