// Lesson G2U01 L2 - transcribed from curriculum/content/G2U01-place-value-1000.md
import type { PracticeItem } from "../u04";

export const G2U01L2_GOAL =
  "I can name the hundreds, tens, and ones places, and say what each digit is worth.";

export const G2U01L2_VOCAB = [
  { term: "Place value", def: "the value a digit gets from its place in a number." },
  { term: "Hundreds place", def: "the third place from the right. A digit there is worth that many hundreds." },
  { term: "Tens place", def: "the middle place in a 3-digit number. A digit there is worth that many tens." },
  { term: "Ones place", def: "the first place from the right. A digit there is worth that many ones." },
];

export const G2U01L2_TEACHING = {
  workedExample:
    "Take apart 472. Step 1 (name the places): from the right - 2 is in the ones place, 7 is in the tens place, 4 is in the hundreds place. Step 2 (name each value): the 4 is worth 400 (4 flats), the 7 is worth 70 (7 rods), the 2 is worth 2 (2 cubes). Step 3 (check by building): 400 + 70 + 2 = 472. The parts add back to the whole number. Say it plainly: a digit's value is the digit times the value of its place. Place first, digit second.",
  selfExplanation: {
    prompt: "The 7 in 472 is worth 70 because...",
    choices: [
      "The 7 sits in the tens place, and 7 tens make 70",
      "7 is a big digit, so it is worth a lot",
      "The 7 is in the middle, so it is worth 7",
    ],
    answer: "The 7 sits in the tens place, and 7 tens make 70",
  },
  paired: "In 835, what is the value of the digit 3? -> 30 (tens place: 3 x 10)",
  faded:
    "\"In 591, the 9 is in the tens place, so its value is 9 x 10 = ___\" -> 90",
};

export const G2U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 472, what is the value of the digit 7?",
    answer: "70",
    hints: [
      "Which place is the 7 sitting in?",
      "Count the places from the right: ones, tens - the 7 is in the tens place, like 7 rods.",
      "Value = 7 x 10. Multiply it out and write the value.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In 835, which digit is in the hundreds place?",
    answer: "8",
    hints: [
      "The hundreds place is which place from the right?",
      "Picture 835 in blocks: the flats digit is the hundreds digit. Count: ones, tens, hundreds.",
      "The third digit from the right is the hundreds digit - name it.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 5 in the tens place?",
    choices: ["523", "352", "235", "503"], answer: "352",
    hints: [
      "The tens place is the middle digit. What must the middle digit be?",
      "Check each middle digit: 2, 5, 3, 0. Only one number has 5 in the middle.",
      "Find the number whose digits are __, 5, __ and choose it.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Write 600 + 30 + 9 as one number.",
    answer: "639",
    hints: [
      "Which part belongs in the hundreds place?",
      "Line the parts up by place: 600 gives digit 6, 30 gives digit 3, 9 gives digit 9.",
      "Write the digits in place order: hundreds, tens, ones.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Maya builds 258 with blocks. How many hundred flats does she use?",
    answer: "2",
    hints: [
      "Which digit of 258 counts the flats?",
      "Flats are hundreds. Look at the hundreds place of 258.",
      "The hundreds digit tells the count of flats - say how many.",
    ],
  },
  {
    n: 6, type: "short",
    question: "What is the value of the digit 4 in 946?",
    answer: "40",
    hints: [
      "Name the place of the 4 first: ones, tens, or hundreds?",
      "From the right: 6 is ones, 4 is tens, 9 is hundreds. The 4 stands for 4 rods.",
      "Value = 4 x 10. Write the product.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which shows 417 pulled apart by places?",
    choices: ["400 + 70 + 1", "400 + 10 + 7", "40 + 10 + 7", "4 + 1 + 7"], answer: "400 + 10 + 7",
    hints: [
      "Read the digits of 417 one place at a time. What is each digit worth?",
      "4 is worth 400, 1 is worth 10, 7 is worth 7. Match those three parts.",
      "Choose the pull-apart with 400, then 10, then 7.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The value of the 3 in 532 is 300, because 3 is a big digit.\" Is Sam right?",
    answer: "30", accept: ["Sam is wrong. In 532 the 3 sits in the tens place, so its value is 30. A digit's value comes from its place, not from the digit alone."],
    hints: [
      "Where does the 3 sit in 532 - which place?",
      "Build 532 in your head: 5 flats, 3 rods, 2 cubes. The 3 counts rods, and each rod is worth 10.",
      "3 rods are worth 3 x 10. Say that value, then judge Sam's claim.",
    ],
    wrongFeedback:
      "The digit does not carry the value - the place does. Show me the 3 in 532 with blocks: it is 3 rods, and rods are worth 10 each.",
  },
  {
    n: 9, type: "short",
    question: "Ben builds a number with 4 flats, 9 rods, and 2 cubes. What number did he build?",
    answer: "492",
    hints: [
      "Flats, rods, and cubes match which places, in order?",
      "4 flats give the hundreds digit 4; 9 rods give the tens digit 9; 2 cubes give the ones digit 2.",
      "Write the three digits in order: hundreds, tens, ones.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write as one number: 5 hundreds + 6 tens + 8 ones.",
    answer: "568",
    hints: [
      "Each part fills one place. Which digit goes first?",
      "Hundreds digit 5, tens digit 6, ones digit 8 - like 5 flats, 6 rods, 8 cubes in a row.",
      "Write the digits in place order to build the number.",
    ],
  },
];
