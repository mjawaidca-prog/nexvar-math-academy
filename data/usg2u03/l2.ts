// Lesson USG2U03 L2 - US G2 "why place-value strategies work" (CCSS 2.NBT.B.9)
import type { PracticeItem } from "../u04";
import type { USG2U03LessonData } from "./index";

export const USG2U03L2_GOAL = "I can explain why addition and subtraction strategies work using place value: adding tens moves only the tens, adding hundreds moves only the hundreds, and ones stay put when no ones are added.";

export const USG2U03L2_VOCAB = [{"term": "Place value", "def": "what a digit is worth because of its place: in 46, the 4 is worth 4 tens (40) and the 6 is worth 6 ones."}, {"term": "Strategy", "def": "a planned way to solve a problem, like adding the tens first and then the ones."}, {"term": "Property of operations", "def": "a rule that is always true, like: changing the order of addends does not change the sum."}];

export const USG2U03L2_TEACHING: USG2U03LessonData["teaching"] = {
  workedExample: "Explain why 46 + 30 = 76 changes only the tens. 46 is 4 tens and 6 ones. 30 is 3 tens and 0 ones. Step 1: add the tens: 4 tens + 3 tens = 7 tens. Step 2: add the ones: 6 ones + 0 ones = 6 ones - nothing was added to the ones, so the ones digit cannot change. Step 3: put it together: 7 tens and 6 ones is 76. The same idea explains 352 + 100 = 452: 100 adds 1 hundred and 0 tens and 0 ones, so only the hundreds digit moves. Strategies work BECAUSE each place is handled separately.",
  selfExplanation: { prompt: "In 46 + 30, the ones digit stays 6 because...", choices: ["Ones digits are never allowed to change in any addition problem at all", "30 adds 0 ones", "The ones digit always copies whatever the tens digit does in addition"], answer: "30 adds 0 ones" },
  paired: "Explain why 125 + 200 = 325 changes only the hundreds digit, then give the sum. -> 200 is 2 hundreds, 0 tens and 0 ones, so only the hundreds can move: 1 hundred + 2 hundreds = 3 hundreds, and the 25 stays. The sum is 325.",
  faded: "\"58 - 20: the tens move ___ to ___ and the ones stay ___, so the answer is ___\" -> 5; 3; 8; 38"
};

export const USG2U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "mc",
    question: "46 + 30 changes only one digit of 46. Which digit changes?",
    choices: ["The ones digit", "The tens digit", "Both digits"],
    answer: "The tens digit",
    hints: ["30 is 3 tens and 0 ones. Which place gets something added?", "The tens place gains 3 tens.", "The ones place gains 0 ones, so it cannot change."],
    wrongFeedback: "30 adds 3 tens and 0 ones, so only the tens digit of 46 changes (4 -> 7). The ones digit stays 6.",
  },
  {
    n: 2,
    type: "short",
    question: "Solve using place value: 46 + 30 = ?",
    answer: "76",
    accept: ["76"],
    hints: ["Add the tens: 4 tens + 3 tens.", "Add the ones: 6 ones + 0 ones.", "Put the tens and ones together."],
    wrongFeedback: "4 tens + 3 tens = 7 tens, and 6 ones + 0 ones = 6 ones: 76.",
  },
  {
    n: 3,
    type: "mc",
    question: "True or false: adding 100 to 352 changes only the hundreds digit.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["100 is 1 hundred, 0 tens and 0 ones.", "Places that gain 0 cannot change.", "Only the place that gains something can move."],
    wrongFeedback: "True. 100 adds 1 hundred and nothing to the tens or ones, so only the hundreds digit changes: 352 -> 452.",
  },
  {
    n: 4,
    type: "short",
    question: "Solve using place value: 352 + 100 = ?",
    answer: "452",
    accept: ["452"],
    hints: ["Only the hundreds digit can move.", "3 hundreds + 1 hundred = 4 hundreds.", "The 52 part stays exactly the same."],
    wrongFeedback: "Only the hundreds move: 352 -> 452.",
  },
  {
    n: 5,
    type: "mc",
    question: "Why does 58 - 20 = 38 keep the ones digit at 8?",
    choices: ["Ones digits can never change", "Only tens are subtracted", "The 8 moves to the tens place and then moves back again at the end"],
    answer: "Only tens are subtracted",
    hints: ["20 is 2 tens and 0 ones.", "Which place loses something, and which place loses nothing?", "The ones lose 0 ones, so the 8 stays."],
    wrongFeedback: "20 subtracts 2 tens and 0 ones. The ones lose nothing, so the ones digit stays 8 - only tens are subtracted.",
  },
  {
    n: 6,
    type: "short",
    question: "Solve using place value: 125 + 200 = ?",
    answer: "325",
    accept: ["325"],
    hints: ["200 is 2 hundreds, 0 tens and 0 ones.", "Only the hundreds digit can move: 1 -> 3.", "The 25 part stays the same."],
    wrongFeedback: "Only the hundreds move: 1 hundred + 2 hundreds = 3 hundreds, so 125 + 200 = 325.",
  },
  {
    n: 7,
    type: "short",
    question: "73 - 30 changes only the tens. What is the ones digit of the answer?",
    answer: "3",
    accept: ["3"],
    hints: ["30 subtracts 0 ones, so the ones cannot change.", "The ones digit of 73 is 3.", "It stays exactly the same in the answer."],
    wrongFeedback: "Subtracting 30 takes away 0 ones, so the ones digit stays 3 (the answer is 43).",
  },
  {
    n: 8,
    type: "short",
    question: "Kim says: \"64 + 20 = 66, because I added the 2 to the ones.\" Find Kim's mistake: what is 64 + 20 really?",
    answer: "84",
    accept: ["84"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["The 2 in 20 is worth 2 TENS, not 2 ones. Place value decides where it goes.", "Add the 2 tens to the tens of 64: 6 tens + 2 tens.", "The 4 ones stay 4."],
    wrongFeedback: "Kim added 2 ones instead of 2 tens. 6 tens + 2 tens = 8 tens with 4 ones: 64 + 20 = 84, not 66.",
  },
  {
    n: 9,
    type: "short",
    question: "Solve using place value: 240 + 30 = ?",
    answer: "270",
    accept: ["270"],
    hints: ["30 adds 3 tens and 0 ones.", "Add the tens: 4 tens + 3 tens = 7 tens.", "Hundreds stay 2, ones stay 0."],
    wrongFeedback: "Only the tens move: 4 tens + 3 tens = 7 tens, so 240 + 30 = 270.",
  },
  {
    n: 10,
    type: "short",
    question: "(a) Solve: 508 + 100 = ? (b) Does 508 + 10 change the hundreds digit? Answer Yes or No.",
    answer: "(a) 608 (b) No",
    accept: ["608; No", "(a) 608. (b) No"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): adding 100 moves only the hundreds digit 5 -> 6.", "For (b): adding 10 moves only the tens digit.", "A move in the tens place leaves the hundreds digit alone."],
    wrongFeedback: "Part (a): hundreds digit 5 -> 6 gives 608. Part (b): adding 10 moves only the tens digit, so the hundreds digit does not change: No.",
  },
];
