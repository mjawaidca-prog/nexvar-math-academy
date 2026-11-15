// Lesson USG1U02 L2 - US G1 "subtracting multiples of 10" (CCSS 1.NBT.C.6)
import type { PracticeItem } from "../u04";
import type { USG1U02LessonData } from "./index";

export const USG1U02L2_GOAL = "I can subtract a multiple of 10 from another multiple of 10, like 70 - 30, by thinking in tens: 7 tens take away 3 tens is 4 tens.";

export const USG1U02L2_VOCAB = [{"term": "Multiple of 10", "def": "a number made only of tens: 10, 20, 30, 40, 50, 60, 70, 80, 90."}, {"term": "Place value", "def": "what a digit is worth because of its place. In 70, the 7 is worth 7 tens."}, {"term": "Subtract", "def": "to take away. Subtracting tens takes away whole tens, not ones."}];

export const USG1U02L2_TEACHING: USG1U02LessonData["teaching"] = {
  workedExample: "Solve 70 - 30 using place value. Step 1: say each number in tens - 70 is 7 tens, and 30 is 3 tens. Step 2: subtract the tens: 7 tens - 3 tens = 4 tens. Step 3: write 4 tens as a number: 40. So 70 - 30 = 40. Check by adding back: 40 + 30 = 70. The ones place is 0 the whole time - subtracting tens never touches the ones.",
  selfExplanation: { prompt: "70 - 30 = 40 because...", choices: ["7 tens take away 3 tens is 4 tens", "You borrow a ten from the number next door every time", "The answer always ends in the same digit as the first number"], answer: "7 tens take away 3 tens is 4 tens" },
  paired: "Solve 60 - 20 the same way. -> 60 is 6 tens and 20 is 2 tens; 6 tens - 2 tens = 4 tens = 40, so 60 - 20 = 40. Check: 40 + 20 = 60.",
  faded: "\"80 - 50: 8 tens - 5 tens = ___ tens = ___\" -> 3; 30"
};

export const USG1U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Solve: 50 - 20 = ?",
    answer: "30",
    accept: ["30"],
    hints: ["Say both numbers in tens.", "50 is 5 tens and 20 is 2 tens. Subtract the tens.", "5 tens - 2 tens = 3 tens. Write 3 tens as a number."],
    wrongFeedback: "Think in tens: 5 tens - 2 tens = 3 tens = 30, so 50 - 20 = 30.",
  },
  {
    n: 2,
    type: "short",
    question: "Solve: 80 - 40 = ?",
    answer: "40",
    accept: ["40"],
    hints: ["Say both numbers in tens.", "80 is 8 tens and 40 is 4 tens.", "8 tens - 4 tens = 4 tens."],
    wrongFeedback: "8 tens - 4 tens = 4 tens = 40, so 80 - 40 = 40.",
  },
  {
    n: 3,
    type: "mc",
    question: "Solve: 60 - 10 = ?",
    choices: ["59", "50", "40"],
    answer: "50",
    hints: ["60 is 6 tens. Take away 1 ten.", "6 tens - 1 ten = 5 tens.", "Write 5 tens as a number."],
    wrongFeedback: "6 tens - 1 ten = 5 tens = 50, so 60 - 10 = 50. The answer 59 subtracts 1 one instead of 1 ten.",
  },
  {
    n: 4,
    type: "short",
    question: "A baker made 90 muffins. He sold 50 muffins. How many muffins are left?",
    answer: "40",
    accept: ["40", "40 muffins"],
    hints: ["Solve 90 - 50 in tens.", "90 is 9 tens and 50 is 5 tens.", "9 tens - 5 tens = 4 tens."],
    wrongFeedback: "9 tens - 5 tens = 4 tens = 40, so 40 muffins are left.",
  },
  {
    n: 5,
    type: "short",
    question: "Solve: 40 - 40 = ?",
    answer: "0",
    accept: ["0"],
    hints: ["Both numbers are 4 tens.", "4 tens - 4 tens leaves no tens at all.", "Taking away everything leaves zero."],
    wrongFeedback: "4 tens - 4 tens = 0 tens, so 40 - 40 = 0.",
  },
  {
    n: 6,
    type: "short",
    question: "Ana says: \"70 - 20 = 60, because I kept the 7 instead of subtracting it.\" Find Ana's mistake: what is 70 - 20 really?",
    answer: "50",
    accept: ["50"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Work in tens: 70 is 7 tens and 20 is 2 tens.", "Subtract the tens digits: 7 - 2.", "That many tens is the answer - do not keep the 7."],
    wrongFeedback: "Ana kept the 7 tens instead of subtracting. 7 tens - 2 tens = 5 tens = 50, so 70 - 20 = 50, not 60.",
  },
  {
    n: 7,
    type: "short",
    question: "Solve: 90 - 30 = ?",
    answer: "60",
    accept: ["60"],
    hints: ["Say both numbers in tens.", "9 tens - 3 tens.", "That gives 6 tens - write it as a number."],
    wrongFeedback: "9 tens - 3 tens = 6 tens = 60, so 90 - 30 = 60.",
  },
  {
    n: 8,
    type: "short",
    question: "(a) Solve: 80 - 30 = ? (b) Solve: 60 - 40 = ?",
    answer: "(a) 50 (b) 20",
    accept: ["50; 20", "(a) 50. (b) 20"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): 8 tens - 3 tens. For (b): 6 tens - 4 tens.", "Write each count of tens as a number.", "(a) gives 5 tens; (b) gives 2 tens."],
    wrongFeedback: "Part (a): 8 tens - 3 tens = 5 tens = 50. Part (b): 6 tens - 4 tens = 2 tens = 20.",
  },
];
