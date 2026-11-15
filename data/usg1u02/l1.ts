// Lesson USG1U02 L1 - US G1 "ten more and ten less" (CCSS 1.NBT.C.5)
import type { PracticeItem } from "../u04";
import type { USG1U02LessonData } from "./index";

export const USG1U02L1_GOAL = "I can find 10 more and 10 less than a two-digit number in my head, without counting: the tens digit changes and the ones stay the same.";

export const USG1U02L1_VOCAB = [{"term": "Ten more", "def": "10 added to a number. Ten more than 34 is 44."}, {"term": "Ten less", "def": "10 taken away from a number. Ten less than 34 is 24."}, {"term": "Tens digit", "def": "the digit that shows how many tens. In 34, the tens digit is 3."}, {"term": "Ones digit", "def": "the digit that shows how many ones. In 34, the ones digit is 4 - it does not change when you add or subtract 10."}];

export const USG1U02L1_TEACHING: USG1U02LessonData["teaching"] = {
  workedExample: "Find 10 more and 10 less than 34 without counting. 34 is 3 tens and 4 ones. Step 1 (ten more): add one more ten - 4 tens and 4 ones is 44. Only the tens digit changed: 3 -> 4. The ones digit stayed 4. Step 2 (ten less): take away one ten - 2 tens and 4 ones is 24. Only the tens digit changed: 3 -> 2. The ones digit stayed 4. Rule: adding or subtracting 10 moves ONLY the tens digit, up or down by 1.",
  selfExplanation: { prompt: "10 more than 34 is 44 because...", choices: ["You count up 10 ones, one by one", "Only the tens digit grows", "The ones digit becomes 4 more than it was before you started"], answer: "Only the tens digit grows" },
  paired: "What is 10 more than 57, and what is 10 less than 57? -> Ten more: 67 (tens digit 5 -> 6, ones stay 7). Ten less: 47 (tens digit 5 -> 4, ones stay 7).",
  faded: "\"10 more than 62 is ___, and 10 less than 62 is ___\" -> 72; 52",
  visuals: { workedExample: { kind: "numberLine", min: 20, max: 50, caption: "Number line from 20 to 50: 34 jumps +10 to 44 and -10 to 24.", points: [{"value": 34, "label": "34"}], jumps: [{"from": 34, "to": 44, "label": "+10"}, {"from": 34, "to": 24, "label": "-10"}] } }
};

export const USG1U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "What is 10 more than 23?",
    answer: "33",
    accept: ["33"],
    hints: ["Only the tens digit changes.", "The tens digit in 23 is 2. Grow it by 1.", "2 tens becomes 3 tens, and the 3 ones stay."],
    wrongFeedback: "10 more changes only the tens digit: 2 tens -> 3 tens, ones stay 3, so 10 more than 23 is 33.",
  },
  {
    n: 2,
    type: "short",
    question: "What is 10 less than 58?",
    answer: "48",
    accept: ["48"],
    hints: ["Only the tens digit changes.", "The tens digit in 58 is 5. Shrink it by 1.", "5 tens becomes 4 tens, and the 8 ones stay."],
    wrongFeedback: "10 less changes only the tens digit: 5 tens -> 4 tens, ones stay 8, so 10 less than 58 is 48.",
  },
  {
    n: 3,
    type: "mc",
    question: "What is 10 more than 71?",
    choices: ["72", "81", "61"],
    answer: "81",
    hints: ["Watch only the tens digit.", "7 tens grows to 8 tens. The 1 one stays.", "Pick the number with 8 tens and 1 one."],
    wrongFeedback: "Ten more than 71 grows the tens digit 7 -> 8 and keeps the one: 81. The answer 72 adds only 1, not 10.",
  },
  {
    n: 4,
    type: "short",
    question: "What is 10 less than 90?",
    answer: "80",
    accept: ["80"],
    hints: ["90 is 9 tens and 0 ones.", "Take away one ten: 9 tens becomes 8 tens.", "The 0 ones stay 0."],
    wrongFeedback: "10 less than 90 takes one ten away: 9 tens -> 8 tens, so the answer is 80.",
  },
  {
    n: 5,
    type: "short",
    question: "Maya has 45 stickers. Her aunt gives her 10 more stickers. How many stickers does Maya have now?",
    answer: "55",
    accept: ["55", "55 stickers"],
    hints: ["10 more means the tens digit grows by 1.", "45 has 4 tens. Grow it to 5 tens.", "The 5 ones stay the same."],
    wrongFeedback: "Gaining 10 stickers grows only the tens digit: 45 -> 55 stickers.",
  },
  {
    n: 6,
    type: "short",
    question: "Ben says: \"10 more than 36 is 37, because I added 1 more.\" Find Ben's mistake: what is 10 more than 36 really?",
    answer: "46",
    accept: ["46"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Ben added 1 one, not 1 ten. 10 more means one whole TEN more.", "Grow the tens digit of 36 by 1.", "3 tens becomes 4 tens; the 6 ones stay."],
    wrongFeedback: "Ben added 1 instead of 10. Ten more grows the tens digit: 36 -> 46.",
  },
  {
    n: 7,
    type: "short",
    question: "What is 10 less than 29?",
    answer: "19",
    accept: ["19"],
    hints: ["Only the tens digit changes.", "2 tens shrinks to 1 ten.", "The 9 ones stay 9."],
    wrongFeedback: "10 less than 29 shrinks the tens digit 2 -> 1 and keeps the 9 ones: 19.",
  },
  {
    n: 8,
    type: "short",
    question: "(a) What is 10 more than 52? (b) What is 10 less than 52?",
    answer: "(a) 62 (b) 42",
    accept: ["62; 42", "(a) 62. (b) 42"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): grow the tens digit 5 -> 6. For (b): shrink the tens digit 5 -> 4.", "The 2 ones never change.", "Write both numbers."],
    wrongFeedback: "Part (a): tens digit 5 -> 6 gives 62. Part (b): tens digit 5 -> 4 gives 42. The ones digit stays 2 in both.",
  },
];
