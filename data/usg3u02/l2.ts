// Lesson USG3U02 L2 - US G3 patterns and word problems with tens (CCSS 3.NBT.A.3)
import type { PracticeItem } from "../u04";
import type { USG3U02LessonData } from "./index";

export const USG3U02L2_GOAL =
  "I can solve word problems with multiples of 10 and explain the zero pattern: the product ends in one zero because one factor is a number of tens.";

export const USG3U02L2_VOCAB = [
  { term: "Pattern", def: "a rule you can see repeating, like products ending in one zero when you multiply by a multiple of 10." },
  { term: "Factor", def: "a number you multiply. In 9 x 80, the factors are 9 and 80." },
  { term: "Zero pattern", def: "when one factor is a multiple of 10, the product is a number of tens, so it is written with one zero at the end." },
];

export const USG3U02L2_TEACHING: USG3U02LessonData["teaching"] = {
  workedExample:
    "Compute 9 x 80, then explain the pattern. Step 1: 80 is 8 tens, so 9 x 80 is 9 x 8 tens. Step 2: 9 x 8 = 72, so we have 72 tens. Step 3: 72 tens is 720. Now the pattern: 9 x 8 = 72, 9 x 80 = 720. The product grew by one zero - not by magic, but because 80 is 8 TENS: the answer counts tens, and a number of tens is always written with one zero at the end (72 tens = 720). The zero is there because one factor was a multiple of 10.",
  selfExplanation: {
    prompt: "Why does 9 x 80 end in exactly one zero?",
    choices: [
      "80 is a number of tens",
      "9 is an odd number, and odd factors always add a zero to the end of the product",
      "You always add zeros until the answer looks big",
    ],
    answer: "80 is a number of tens",
  },
  paired:
    "A theater row has 70 seats. How many seats are in 3 rows? Use tens: 3 x 7 tens = 21 tens. -> 210 seats",
  faded:
    "\"8 x 50: 50 is 5 tens, 8 x 5 tens = ___ tens = ___.\" -> 40 tens; 400",
};

export const USG3U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Each box holds 80 crayons. How many crayons are in 9 boxes?",
    answer: "720", accept: ["720 crayons"],
    hints: ["This is 9 x 80. Think of 80 as 8 tens.", "9 x 8 tens = 72 tens.", "72 tens is 720."],
    wrongFeedback: "9 x 8 tens = 72 tens = 720 crayons.",
  },
  {
    n: 2, type: "short",
    question: "A bus carries 70 students on each trip. How many students ride in 3 trips?",
    answer: "210", accept: ["210 students"],
    hints: ["This is 3 x 70, or 3 x 7 tens.", "3 x 7 tens = 21 tens.", "21 tens is 210."],
    wrongFeedback: "3 x 7 tens = 21 tens = 210 students.",
  },
  {
    n: 3, type: "mc",
    question: "The pattern is 2 x 30 = 60, 3 x 30 = 90, 4 x 30 = ?. What comes next?",
    choices: ["120", "100", "430", "12"], answer: "120",
    hints: ["Each step multiplies 30 by one more. Compute 4 x 30 in tens.", "4 x 3 tens = 12 tens.", "12 tens is written 120."],
    wrongFeedback: "The pattern multiplies by 30 each time: 4 x 3 tens = 12 tens = 120.",
  },
  {
    n: 4, type: "short",
    question: "One ticket costs $40. How much do 6 tickets cost? Write the number of dollars.",
    answer: "240", accept: ["240 dollars", "$240"],
    hints: ["This is 6 x 40, or 6 x 4 tens.", "6 x 4 tens = 24 tens.", "24 tens is 240."],
    wrongFeedback: "6 x 4 tens = 24 tens = $240.",
  },
  {
    n: 5, type: "short",
    question: "Compute 5 x 90.",
    answer: "450", accept: ["450"],
    hints: ["90 is 9 tens.", "5 x 9 tens = 45 tens.", "45 tens is written 450."],
    wrongFeedback: "5 x 9 tens = 45 tens = 450.",
  },
  {
    n: 6, type: "mc",
    question: "Which multiplication has a product of 280?",
    choices: ["4 x 70", "3 x 80", "2 x 90", "5 x 60"], answer: "4 x 70",
    hints: ["Compute each choice in tens and look for 28 tens.", "4 x 7 tens = 28 tens.", "28 tens is written 280."],
    wrongFeedback: "4 x 7 tens = 28 tens = 280.",
  },
  {
    n: 7, type: "short",
    question: "Fill in the missing factor: ___ x 60 = 300.",
    answer: "5", accept: ["5"],
    hints: ["300 is 30 tens. Think: ___ x 6 tens = 30 tens.", "What times 6 makes 30?", "Check your factor by multiplying it by 60."],
    wrongFeedback: "30 tens in groups of 6 tens gives 5 groups, so the missing factor is 5. Check: 5 x 60 = 300.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says 8 x 40 = 32 because 8 x 4 = 32. Find Ben's mistake: what is the correct product of 8 x 40?",
    answer: "320", accept: ["320"],
    hints: [
      "Ben multiplied 8 x 4 but forgot what the 4 stands for in 40.",
      "40 is 4 tens, so the answer counts tens: 8 x 4 tens.",
      "32 tens written as a number is the correct product.",
    ],
    wrongFeedback:
      "8 x 4 = 32 counts TENS here, because 40 is 4 tens: 8 x 4 tens = 32 tens = 320. Ben dropped the tens.",
  },
  {
    n: 9, type: "short",
    question: "Each bag holds 30 marbles. How many marbles are in 7 bags?",
    answer: "210", accept: ["210 marbles"],
    hints: ["This is 7 x 30, or 7 x 3 tens.", "7 x 3 tens = 21 tens.", "21 tens is 210."],
    wrongFeedback: "7 x 3 tens = 21 tens = 210 marbles.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Compute 9 x 60. Write the product.",
    answer: "540", accept: ["540"],
    hints: ["60 is 6 tens.", "9 x 6 tens = 54 tens.", "54 tens is written 540."],
    wrongFeedback: "9 x 6 tens = 54 tens = 540.",
  },
];
