// Lesson MBG2U01 L1 - MB G2 2.N.4 "Represent and describe numbers to 100,
// concretely, pictorially, and symbolically."
import type { PracticeItem } from "../u04";
import type { MBG2U01LessonData } from "./index";

export const MBG2U01L1_GOAL =
  "I can represent and describe numbers to 100 with base-ten blocks, ten frames, words, and expanded form.";

export const MBG2U01L1_VOCAB = [
  { term: "Ten rod", def: "a base-ten block that shows 10 ones joined together. One rod is worth 10." },
  { term: "Expanded form", def: "a number written as tens plus ones. 47 in expanded form is 40 + 7." },
  { term: "Ten frame", def: "a frame with 10 boxes. A full frame shows 10." },
  { term: "One more", def: "the number right after a number when you count up by 1. One more than 46 is 47." },
];

export const MBG2U01L1_TEACHING: MBG2U01LessonData["teaching"] = {
  workedExample:
    "Show 47 in many ways. Step 1 (blocks): the first digit, 4, tells us the tens - use 4 ten rods. The second digit, 7, tells us the ones - use 7 single cubes. Step 2 (expanded form): 4 tens is 40 and 7 ones is 7, so 47 = 40 + 7. Step 3 (words): 47 is 'forty-seven.' Step 4 (ten frames): fill 4 whole ten frames, then put 7 counters in the next frame - that also shows 47. Every way shows the same amount, 47, because each way keeps the 4 tens and the 7 ones.",
  selfExplanation: {
    prompt: "Why do 4 ten rods and 7 single cubes show 47 and not 74?",
    choices: [
      "Because the rods are worth 10 each, so 4 rods make 40, and then there are 7 ones",
      "Because blocks always show the bigger digit first, even if the digits swap places",
      "Because 4 and 7 are Maya's favourite digits",
    ],
    answer: "Because the rods are worth 10 each, so 4 rods make 40, and then there are 7 ones",
  },
  paired:
    "Show 35 with blocks and in expanded form. -> Use 3 ten rods and 5 single cubes. Expanded form: 30 + 5 = 35.",
  faded:
    "Show 62 in expanded form: 62 = 60 + ___ . -> 2",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "47",
      showExpanded: true,
      caption: "47 is 4 tens and 7 ones: 40 + 7.",
    },
  },
};

export const MBG2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Maya builds 36 with base-ten blocks. How many ten rods does she use?",
    answer: "3", accept: ["three", "3 rods", "3 ten rods"],
    hints: [
      "Look at the first digit of 36. It tells the tens.",
      "36 is 3 tens and 6 ones.",
      "The tens digit is 3, so she uses that many rods.",
    ],
    wrongFeedback:
      "The first digit of 36 is 3, and it stands for 3 tens. Maya uses 3 ten rods and 6 single cubes.",
  },
  {
    n: 2, type: "mc",
    question: "Which is the expanded form of 58?",
    choices: ["5 + 80", "50 + 8", "5 + 8"],
    answer: "50 + 8",
    hints: [
      "Split 58 into its tens part and its ones part.",
      "The 5 in 58 is worth 50, and the 8 is worth 8.",
      "Pick the choice that adds 50 and 8.",
    ],
    wrongFeedback:
      "In 58, the 5 sits in the tens place, so it is worth 50, and the 8 is worth 8. The expanded form is 50 + 8.",
  },
  {
    n: 3, type: "short",
    question: "Write 74 in words.",
    answer: "Seventy-four", accept: ["seventy-four", "seventy four"],
    hints: [
      "Say the tens part first: 7 tens is 'seventy.'",
      "Then say the ones part: 4 is 'four.'",
      "Join the parts: seventy and four.",
    ],
    wrongFeedback:
      "74 has 7 tens and 4 ones. 7 tens in words is 'seventy' and the ones digit gives 'four,' so 74 is 'seventy-four.'",
  },
  {
    n: 4, type: "mc",
    question: "On ten frames, 3 frames are completely full and the next frame has 5 counters in it. Which number do the frames show?",
    choices: ["25", "35", "53"],
    answer: "35",
    hints: [
      "Each full frame is worth 10. Count the full frames first.",
      "3 full frames make 30, and then there are 5 more counters.",
      "30 and 5 more makes this number.",
    ],
    wrongFeedback:
      "Each full ten frame is 10, so 3 full frames are 30. Add the 5 extra counters: 30 + 5 = 35.",
  },
  {
    n: 5, type: "short",
    question: "A class in Winnipeg counted books on a shelf. What number is one more than 46?",
    answer: "47", accept: ["forty-seven", "47 books"],
    hints: [
      "Count up by 1, starting at 46.",
      "After 46 comes the next counting number.",
      "46, then one more step lands on this number.",
    ],
    wrongFeedback:
      "Counting up by 1 from 46 gives 47, so one more than 46 is 47. That is why 47 can be described as 4 tens and 7 ones, one more than 46.",
  },
  {
    n: 6, type: "mc",
    question: "Which blocks show 62?",
    choices: ["6 ten rods and 2 single cubes", "2 ten rods and 6 single cubes", "62 ten rods"],
    answer: "6 ten rods and 2 single cubes",
    hints: [
      "The first digit of 62 tells the number of ten rods.",
      "62 is 6 tens and 2 ones.",
      "Pick the blocks with 6 rods and 2 cubes.",
    ],
    wrongFeedback:
      "62 is made of 6 tens and 2 ones, so it needs 6 ten rods and 2 single cubes. The blocks with 2 rods and 6 cubes show 26, not 62.",
  },
  {
    n: 7, type: "short",
    question: "Write the number that has 8 tens and 4 ones.",
    answer: "84", accept: ["eighty-four", "84"],
    hints: [
      "8 tens is worth 80.",
      "Put the tens first, then the ones: 80 and 4 more.",
      "80 + 4 makes this two-digit number.",
    ],
    wrongFeedback:
      "8 tens is 80, and adding 4 ones gives 80 + 4 = 84. The number with 8 tens and 4 ones is 84.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "What number is shown by 5 ten rods and 9 single cubes?",
    answer: "59", accept: ["fifty-nine", "59"],
    hints: [
      "Count the rods first: each rod is worth 10.",
      "5 rods are worth 50. Then add the 9 single cubes.",
      "50 + 9 makes this number.",
    ],
    wrongFeedback:
      "5 ten rods are worth 5 x 10 = 50, and 9 single cubes are worth 9. 50 + 9 = 59.",
  },
  {
    n: 9, type: "mc",
    question: "Which words match the numeral 41?",
    choices: ["Fourteen", "Forty-one", "Forty-ten"],
    answer: "Forty-one",
    hints: [
      "Read the tens first: 41 has 4 tens.",
      "4 tens in words starts with 'forty,' not 'fourteen.'",
      "Then read the ones digit, 1.",
    ],
    wrongFeedback:
      "41 is 4 tens and 1 one, so in words it is 'forty-one.' 'Fourteen' is 14 - the digits are in the other order.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Sam builds a number with 9 ten rods and 2 single cubes and says, 'My blocks show 29.' Is Sam correct?",
    choices: [
      "Yes - 9 rods and 2 cubes show 29",
      "No - 9 ten rods and 2 single cubes show 92",
      "No - 9 ten rods and 2 single cubes show 11",
    ],
    answer: "No - 9 ten rods and 2 single cubes show 92",
    hints: [
      "Work out what Sam's blocks are worth: 9 rods at 10 each, plus 2 cubes.",
      "9 x 10 = 90, and 90 + 2 is the number his blocks show.",
      "Compare that number with 29. Are they the same?",
    ],
    wrongFeedback:
      "Each ten rod is worth 10, so 9 rods are worth 90. With 2 single cubes, the blocks show 90 + 2 = 92, not 29. Sam swapped the digits - he is not correct.",
  },
];
