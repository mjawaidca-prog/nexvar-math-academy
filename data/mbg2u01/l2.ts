// Lesson MBG2U01 L2 - MB G2 2.N.7 "Illustrate, concretely and pictorially,
// the meaning of place value for numbers to 100."
import type { PracticeItem } from "../u04";
import type { MBG2U01LessonData } from "./index";

export const MBG2U01L2_GOAL =
  "I can explain what each digit in a number to 100 is worth, trade 10 ones for 1 ten, and compare numbers by looking at the tens first.";

export const MBG2U01L2_VOCAB = [
  { term: "Place value", def: "the value a digit gets from its place in a number. In 52, the 5 is in the tens place, so it is worth 50." },
  { term: "Tens place", def: "the place on the left in a two-digit number. Its digit tells how many tens there are." },
  { term: "Ones place", def: "the place on the right in a two-digit number. Its digit tells how many single ones there are." },
  { term: "Trade", def: "to swap 10 single ones for 1 ten. The amount stays the same - only the blocks change." },
];

export const MBG2U01L2_TEACHING: MBG2U01LessonData["teaching"] = {
  workedExample:
    "Look at 52. Step 1: find the tens place - it is the left digit, 5. That 5 means 5 tens, and 5 tens is worth 50. Step 2: find the ones place - it is the right digit, 2. That 2 means 2 single ones, worth 2. Step 3: check the whole number: 50 + 2 = 52. The same digit can be worth different amounts in different places: a 5 in the tens place is worth 50, but a 5 in the ones place would be worth only 5. Place value works because a digit's place tells you whether to count it as tens or as ones.",
  selfExplanation: {
    prompt: "In 25, the digit 5 is worth only 5. In 52, the digit 5 is worth 50. Why?",
    choices: [
      "Because 52 is a bigger number, so all of its digits grow",
      "Because digits are always worth more on Tuesdays in Manitoba than on any other day",
      "Because in 52 the 5 sits in the tens place, and in 25 it sits in the ones place",
    ],
    answer: "Because in 52 the 5 sits in the tens place, and in 25 it sits in the ones place",
  },
  paired:
    "In 74, what is each digit worth? -> The 7 is in the tens place, so it is worth 70. The 4 is in the ones place, so it is worth 4. Check: 70 + 4 = 74.",
  faded:
    "In 86, the digit 8 is in the tens place, so the 8 is worth ___ . -> 80",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "52",
      highlightPlace: "tens",
      showExpanded: true,
      caption: "52 is 5 tens and 2 ones: the 5 is worth 50 and the 2 is worth 2.",
    },
  },
};

export const MBG2U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the number 57, what is the value of the digit 5?",
    choices: ["5", "50", "57"],
    answer: "50",
    hints: [
      "Where does the 5 sit in 57 - on the left or on the right?",
      "The left place is the tens place.",
      "5 in the tens place means 5 tens. What is 5 tens worth?",
    ],
    wrongFeedback:
      "In 57, the 5 is in the tens place, so it means 5 tens, which is worth 50. A 5 in the ones place would be worth only 5.",
  },
  {
    n: 2, type: "short",
    question: "In the number 38, what is the value of the digit 3?",
    answer: "30", accept: ["thirty", "30", "3 tens"],
    hints: [
      "Find the 3 in 38. Which place is it in?",
      "The 3 is the left digit, so it is in the tens place.",
      "3 tens is worth this amount.",
    ],
    wrongFeedback:
      "In 38, the 3 sits in the tens place, so it means 3 tens, worth 30. The 8 in the ones place is worth 8.",
  },
  {
    n: 3, type: "mc",
    question: "Ana has 14 single cubes. She trades 10 of the cubes for 1 ten rod. How many single cubes does she have left?",
    choices: ["4", "10", "14"],
    answer: "4",
    hints: [
      "She starts with 14 cubes and gives 10 of them away in the trade.",
      "Subtract: 14 - 10.",
      "14 take away 10 leaves this many single cubes.",
    ],
    wrongFeedback:
      "Ana trades 10 cubes away, so she has 14 - 10 = 4 single cubes left, plus her new ten rod. Her total is still 14 - the trade did not change the amount.",
  },
  {
    n: 4, type: "short",
    question: "Which number is greater: 46 or 64?",
    answer: "64", accept: ["sixty-four", "64 is greater"],
    hints: [
      "Compare the tens first, before you look at the ones.",
      "46 has 4 tens. 64 has 6 tens.",
      "More tens means a greater number, no matter what the ones are.",
    ],
    wrongFeedback:
      "Compare the tens first: 64 has 6 tens and 46 has only 4 tens. Since 6 tens is more than 4 tens, 64 is greater - the ones digits cannot change that.",
  },
  {
    n: 5, type: "mc",
    question: "In the number 33, what do the two digits 3 mean?",
    choices: [
      "Both digits mean 3",
      "The first 3 means 30 and the second 3 means 3",
      "The first 3 means 3 and the second 3 means 30",
    ],
    answer: "The first 3 means 30 and the second 3 means 3",
    hints: [
      "The two 3s sit in different places.",
      "The left 3 is in the tens place. The right 3 is in the ones place.",
      "A digit in the tens place is worth ten times a digit in the ones place.",
    ],
    wrongFeedback:
      "The first 3 is in the tens place, so it means 3 tens, which is 30. The second 3 is in the ones place, so it means 3 ones, which is 3. Same digit, different places, different values.",
  },
  {
    n: 6, type: "short",
    question: "Mia has 2 ten rods and 15 single cubes. She trades 10 of her cubes for 1 more ten rod. How many ten rods does she have now?",
    answer: "3", accept: ["three", "3 rods", "3 ten rods"],
    hints: [
      "She starts with 2 rods. The trade gives her 1 more rod.",
      "Add the rods: 2 rods + 1 rod.",
      "Trading cubes for a rod adds one rod to her pile.",
    ],
    wrongFeedback:
      "Mia starts with 2 ten rods, and the trade adds 1 more rod, so she has 2 + 1 = 3 ten rods. She also has 5 single cubes left, and 3 tens and 5 ones is still 35, the amount she started with.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is smaller: 71 or 69?",
    choices: ["71", "69", "They are the same"],
    answer: "69",
    hints: [
      "Compare the tens first, even though one number has bigger ones.",
      "71 has 7 tens. 69 has 6 tens.",
      "Fewer tens means a smaller number.",
    ],
    wrongFeedback:
      "Compare the tens first: 69 has 6 tens and 71 has 7 tens, so 69 is smaller. The 9 ones in 69 do not beat a whole extra ten.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In the number 85, what is the value of the digit 8?",
    answer: "80", accept: ["eighty", "80", "8 tens"],
    hints: [
      "Find the 8 in 85. Which place is it in?",
      "The 8 is the left digit, in the tens place.",
      "8 tens is worth this amount.",
    ],
    wrongFeedback:
      "In 85, the 8 is in the tens place, so it means 8 tens, worth 80. The 5 in the ones place is worth 5, and 80 + 5 = 85.",
  },
  {
    n: 9, type: "mc",
    question: "Which number has a digit 6 that means 6 ones?",
    choices: ["61", "16", "60"],
    answer: "16",
    hints: [
      "6 ones means the 6 must sit in the ones place, on the right.",
      "In 61 and 60, the 6 is on the left, in the tens place.",
      "Pick the number with 6 on the right.",
    ],
    wrongFeedback:
      "A digit means 'ones' when it sits in the ones place, on the right. In 16, the 6 is in the ones place, so it means 6 ones. In 61 and 60, the 6 is in the tens place and means 60.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Lena says, 'In 44, both digits 4 mean the same amount.' Is Lena correct?",
    choices: [
      "Yes - both digits 4 mean 4",
      "No - the first 4 means 40 and the second 4 means 4",
      "No - the first 4 means 4 and the second 4 means 40",
    ],
    answer: "No - the first 4 means 40 and the second 4 means 4",
    hints: [
      "Look at the place of each 4 in 44.",
      "The first 4 is in the tens place. The second 4 is in the ones place.",
      "Tens and ones are worth different amounts, so the two 4s cannot mean the same.",
    ],
    wrongFeedback:
      "The first 4 in 44 is in the tens place and means 40. The second 4 is in the ones place and means 4. 40 and 4 are different amounts, so Lena is not correct.",
  },
];
