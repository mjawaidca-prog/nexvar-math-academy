// Lesson G3U03 L1 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";

export const G3U03L1_GOAL =
  "I can use my two-digit strategies - partial sums and counting on - to add and subtract three-digit numbers. The strategies do not change. Only the numbers grow.";

export const G3U03L1_VOCAB = [
  { term: "Strategy", def: "a chosen way to solve a problem. You already own good ones from Grade 2." },
  { term: "Partial sums", def: "adding place by place: hundreds with hundreds, tens with tens, ones with ones, then joining the parts." },
  { term: "Counting on", def: "starting at the smaller number and jumping up to the bigger number to find the difference." },
  { term: "Sum", def: "the result of an addition. (The result of a subtraction is the difference.)" },
];

export const G3U03L1_TEACHING = {
  workedExample:
    "246 + 358. Step 1 (split by place): hundreds 200 + 300 = 500. Tens 40 + 50 = 90. Ones 6 + 8 = 14. Step 2 (join the parts): 500 + 90 = 590; 590 + 14 = 604. Say it plainly: this is the Grade 2 strategy with one extra part. The hundreds are just one more partial sum.",
  selfExplanation: {
    prompt: "Partial sums give the right answer because...",
    choices: [
      "Adding hundreds to hundreds, tens to tens, and ones to ones adds every part of both numbers exactly once",
      "The parts can be added in any order, so the order of the digits does not matter at all",
    ],
    answer: "Adding hundreds to hundreds, tens to tens, and ones to ones adds every part of both numbers exactly once",
  },
  paired: "357 + 264: hundreds 300 + 200 = 500; tens 50 + 60 = 110; ones 7 + 4 = 11; join -> 621",
  faded:
    "\"428 + 275: hundreds 400 + 200 = 600; tens 20 + 70 = 90; ones 8 + 5 = 13; join: 600 + 90 + 13 = ___\" -> 703",
};

export const G3U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "246 + 358 = ___ (use partial sums)",
    answer: "604",
    hints: [
      "Split both numbers by place. What are the three parts?",
      "Hundreds 200 + 300 = 500. Tens 40 + 50 = 90. Ones 6 + 8 = 14.",
      "Join the parts: 500 + 90 + 14.",
    ],
  },
  {
    n: 2, type: "short",
    question: "512 - 268 = ___ (count on in jumps)",
    answer: "244",
    hints: [
      "Start at 268. What friendly hundred do you jump to first?",
      "Jumps: 268 -> 300 (32), 300 -> 500 (200), 500 -> 512 (12).",
      "Add the jumps: 32 + 200 + 12.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "357 + 264 = ___",
    choices: ["611", "621", "511", "711"], answer: "621",
    hints: [
      "Use partial sums. Which place gives a part bigger than 100?",
      "Parts: 500, 110, 11. Option A joined 500 + 100 + 11 - it shrank the tens part.",
      "Join all three parts at full size and match.",
    ],
  },
  {
    n: 4, type: "short",
    question: "634 - 357 = ___",
    answer: "277",
    hints: [
      "Count on from 357. First jump lands on 400 - how big is it?",
      "Jumps: 43, then 200 (400 -> 600), then 34 (600 -> 634).",
      "Add the three jumps.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A school collected 268 cans in May. It collected 375 cans in June. How many cans did it collect in all?",
    answer: "643",
    hints: [
      "\"In all\" means join the two months - which operation?",
      "Partial sums: 200 + 300 = 500; 60 + 70 = 130; 8 + 5 = 13.",
      "Join: 500 + 130 + 13.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Sam had 523 stickers. He gave 148 stickers to his friend. How many stickers does Sam have left?",
    answer: "375",
    hints: [
      "Stickers leave Sam - subtract. Count on from 148 or subtract by place?",
      "Counting on: 148 -> 200 (52), 200 -> 500 (300), 500 -> 523 (23).",
      "Add the jumps: 52 + 300 + 23.",
    ],
  },
  {
    n: 7, type: "short",
    question: "428 + 275 = ___",
    answer: "703",
    hints: [
      "Partial sums: what are the hundreds, tens and ones parts?",
      "Parts: 600, 90, 13. Watch the ones part - it is bigger than 9 and that is fine.",
      "Join: 600 + 90 + 13.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena added 375 + 248 with partial sums. She wrote: \"Hundreds 500, tens 110, ones 13. The answer is 51013.\" Find Lena's mistake and give the correct sum.",
    answer: "623", accept: ["Lena glued her partial sums together side by side instead of adding them. The parts must be joined: 500 + 110 + 13 = 623. Correct sum: 623."],
    hints: [
      "Read Lena's answer aloud. Can a sum of two three-digit numbers have five digits?",
      "Her three parts are right. What operation joins parts into one number?",
      "Join the parts in order: 500 + 110 = 610; 610 + 13.",
    ],
    wrongFeedback:
      "Parts are joined by ADDING, not by writing them side by side. 500 + 110 + 13: say each part's full value, then join them one at a time.",
  },
  {
    n: 9, type: "short",
    question: "A bus drove 386 km on Monday. It drove 297 km on Tuesday. How many kilometres did it drive in all?",
    answer: "683",
    hints: [
      "Total distance - add.",
      "Partial sums: 300 + 200 = 500; 80 + 90 = 170; 6 + 7 = 13.",
      "Join: 500 + 170 + 13.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "815 - 476 = ___",
    answer: "339",
    hints: [
      "Count on from 476. Your first jump should land on a friendly hundred.",
      "Jumps: 476 -> 500 (24), 500 -> 800 (300), 800 -> 815 (15).",
      "Add the jumps: 24 + 300 + 15. Then check by adding 339 to 476.",
    ],
  },
];
