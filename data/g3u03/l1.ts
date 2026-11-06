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
    question: "354 + 267 = ___ (use partial sums)",
    answer: "621",
    hints: [
      "Split both numbers by place. What are the three parts?",
      "Hundreds 300 + 200 = 500. Tens 50 + 60 = 110. Ones 4 + 7 = 11.",
      "Join the parts: 500 + 110 + 11.",
    ],
    wrongFeedback:
      "Split by place and join at full value: hundreds 500, tens 110, ones 11. Join them in order: 500 + 110 + 11 = 621. A part bigger than 100 is fine — it joins whole.",
  },
  {
    n: 2, type: "short",
    question: "512 - 268 = ___ (count on in jumps)",
    answer: "244",
    visual: {
      kind: "numberLine",
      min: 250, max: 530, start: 268,
      jumps: [
        { from: 268, to: 300, label: "+ 32" },
        { from: 300, to: 500, label: "+ 200" },
        { from: 500, to: 512, label: "+ 12" },
      ],
      caption: "Count on from 268 in three jumps: to 300, to 500, to 512. The difference is the jumps added together.",
    },
    hints: [
      "Start at 268. What friendly hundred do you jump to first?",
      "Jumps: 268 -> 300 (32), 300 -> 500 (200), 500 -> 512 (12).",
      "Add the jumps: 32 + 200 + 12.",
    ],
    wrongFeedback:
      "Count on from 268 and add the jumps: 268 to 300 is 32, 300 to 500 is 200, 500 to 512 is 12. The jumps total 32 + 200 + 12 = 244.",
  },
  {
    n: 3, type: "mc",
    question: "426 + 378 = ___",
    choices: ["804", "794", "704", "814"], answer: "804",
    hints: [
      "Use partial sums — add each place at its full value.",
      "Parts: 700, 90, 14. One option dropped the ones part's ten; another shrank the hundreds part.",
      "Join all three parts at full size and match.",
    ],
    wrongFeedback:
      "Join the parts at full size: 700 + 90 + 14 = 804. The ones part is 14 — its ten belongs in the join. Dropping it gives 794.",
  },
  {
    n: 4, type: "short",
    question: "634 - 357 = ___",
    answer: "277",
    visual: {
      kind: "numberLine",
      min: 340, max: 650, start: 357,
      jumps: [
        { from: 357, to: 400, label: "+ 43" },
        { from: 400, to: 600, label: "+ 200" },
        { from: 600, to: 634, label: "+ 34" },
      ],
      caption: "Count on from 357: first jump lands on 400, then a big jump of 200, then the last small jump to 634.",
    },
    hints: [
      "Count on from 357. First jump lands on 400 - how big is it?",
      "Jumps: 43, then 200 (400 -> 600), then 34 (600 -> 634).",
      "Add the three jumps.",
    ],
    wrongFeedback:
      "Count on from 357: 357 to 400 is 43, 400 to 600 is 200, 600 to 634 is 34. Add the jumps: 43 + 200 + 34 = 277.",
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
    wrongFeedback:
      "Join the partial sums at full size: hundreds 500, tens 130, ones 13. 500 + 130 + 13 = 643. The tens part is 130 — it joins whole, overflow and all.",
  },
  {
    n: 6, type: "short",
    question: "Sam had 523 stickers. He gave 148 stickers to his friend. How many stickers does Sam have left?",
    answer: "375",
    visual: {
      kind: "numberLine",
      min: 130, max: 540, start: 148,
      jumps: [
        { from: 148, to: 200, label: "+ 52" },
        { from: 200, to: 500, label: "+ 300" },
        { from: 500, to: 523, label: "+ 23" },
      ],
      caption: "Sam's stickers leave, so count on from 148 up to 523. Add the three jumps to find how many left.",
    },
    hints: [
      "Stickers leave Sam - subtract. Count on from 148 or subtract by place?",
      "Counting on: 148 -> 200 (52), 200 -> 500 (300), 500 -> 523 (23).",
      "Add the jumps: 52 + 300 + 23.",
    ],
    wrongFeedback:
      "Count on from 148: 148 to 200 is 52, 200 to 500 is 300, 500 to 523 is 23. The jumps total 52 + 300 + 23 = 375.",
  },
  {
    n: 7, type: "short",
    question: "537 + 286 = ___",
    answer: "823",
    hints: [
      "Partial sums: what are the hundreds, tens and ones parts?",
      "Parts: 700, 110, 13. Watch the tens part - it passes 100 and that is fine.",
      "Join: 700 + 110 + 13.",
    ],
    wrongFeedback:
      "Join the parts at full size: 700 + 110 + 13 = 823. The tens part is 110 — a three-digit part is fine; it joins whole.",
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
    answer: "683 km", accept: ["683", "683 kilometres", "683 kilometers"],
    hints: [
      "Total distance - add.",
      "Partial sums: 300 + 200 = 500; 80 + 90 = 170; 6 + 7 = 13.",
      "Join: 500 + 170 + 13.",
    ],
    wrongFeedback:
      "Join the parts: hundreds 500, tens 170, ones 13. 500 + 170 + 13 = 683. The bus drove 683 km in all.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "815 - 476 = ___",
    answer: "339",
    visual: {
      kind: "numberLine",
      min: 460, max: 830, start: 476,
      jumps: [
        { from: 476, to: 500, label: "+ 24" },
        { from: 500, to: 800, label: "+ 300" },
        { from: 800, to: 815, label: "+ 15" },
      ],
      caption: "Count on from 476: the first jump lands on the friendly hundred 500. Add all three jumps, then check by adding your answer back to 476.",
    },
    hints: [
      "Count on from 476. Your first jump should land on a friendly hundred.",
      "Jumps: 476 -> 500 (24), 500 -> 800 (300), 800 -> 815 (15).",
      "Add the jumps: 24 + 300 + 15. Then check by adding 339 to 476.",
    ],
    wrongFeedback:
      "Stop and add the jumps: 476 to 500 is 24, 500 to 800 is 300, and 800 to 815 is 15. The jumps total 24 + 300 + 15 = 339.",
  },
];
