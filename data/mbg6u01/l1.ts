// Lesson MBG6U01 L1 - MB G6 6.N.2 "Solve problems involving large
// numbers, using technology."
import type { PracticeItem } from "../u04";
import type { MBG6U01LessonData } from "./index";

export const MBG6U01L1_GOAL =
  "I can solve multi-step problems with large numbers using a calculator: choose the operations in order, enter numbers carefully, and check the display with an estimate.";

export const MBG6U01L1_VOCAB = [
  { term: "Estimate", def: "a quick calculation with rounded numbers, used to check whether an exact answer is reasonable." },
  { term: "Display", def: "the answer a calculator shows after you enter a calculation. Always read it carefully - one extra zero changes everything." },
  { term: "Operation sequence", def: "the operations you do, in order, to solve a problem - for example multiply first, then add." },
  { term: "Place value", def: "the value of a digit from its position. In 246,305 the 2 is worth 200,000, so every digit must be entered in the right place." },
];

export const MBG6U01L1_TEACHING: MBG6U01LessonData["teaching"] = {
  workedExample:
    "A factory in Winnipeg packs 12,450 boxes in one day. How many boxes does it pack in 24 days? Use a calculator. Step 1 - choose the operation: the same amount each day, so multiply: 12,450 x 24. Step 2 - estimate first: round 12,450 to 12,000, and 12,000 x 24 is about 288,000, so the answer should be near 300,000. Step 3 - enter carefully on the calculator: 12450 x 24, and the display shows 298800. Step 4 - check: 298,800 is close to the estimate of about 288,000, so it is reasonable. Answer: 298,800 boxes. Estimating first works because it catches keying errors - if the display had shown 29,880 or 2,988,000, the estimate would tell you a digit went wrong.",
  selfExplanation: {
    prompt: "Why do we estimate BEFORE using the calculator in the worked example?",
    choices: [
      "To catch a keying error, like an extra zero",
      "Because the estimate is always the exact answer, so the calculator step can be skipped",
      "Because calculators are not allowed to show numbers with commas in them",
    ],
    answer: "To catch a keying error, like an extra zero",
  },
  paired:
    "A fair in Brandon welcomes 8,375 visitors each day for 6 days. How many visitors is that in total? Use a calculator. -> Multiply: 8,375 x 6 = 50,250 visitors. Estimate check: 8,000 x 6 = 48,000, and 50,250 is close, so the display is reasonable.",
  faded:
    "Tour boats near Churchill carry 15,240 passengers in one season. Use a calculator: over 3 equal seasons they would carry 15,240 x 3 = ___ passengers. -> 45,720",
};

export const MBG6U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You are about to solve a two-step problem with a calculator. What should you do FIRST?",
    choices: [
      "Press keys quickly and copy whatever the display shows",
      "Decide what operations to do, and in what order",
      "Round every number to the nearest ten and never use the real numbers",
    ],
    answer: "Decide what operations to do, and in what order",
    hints: [
      "A calculator only does what you tell it - it does not know your problem.",
      "Plan the calculation before you touch the keys.",
      "First decide the operations and their order.",
    ],
    wrongFeedback:
      "A calculator follows your plan, so the plan comes first: decide which operations the problem needs and in what order. Copying the display without a plan - or without an estimate check - lets keying errors slip through.",
  },
  {
    n: 2, type: "short",
    question: "Use a calculator: a Winnipeg school division prints 23,500 pages each month. How many pages does it print in 7 months?",
    answer: "164,500", accept: ["164500", "164,500 pages", "164500 pages"],
    hints: [
      "The same amount is printed each month, so which operation joins 23,500 and 7?",
      "Multiply: enter 23500 x 7 on the calculator.",
      "23,500 x 7 = 164,500 pages.",
    ],
    wrongFeedback:
      "Each month adds the same 23,500 pages, so multiply: 23,500 x 7 = 164,500. Estimate check: 24,000 x 7 = 168,000, and 164,500 is close, so the display is reasonable.",
  },
  {
    n: 3, type: "mc",
    question: "Jon uses a calculator for 48,200 x 3 and the display shows 1,446,000. His estimate was 48,000 x 3 = 144,000. What should Jon conclude?",
    choices: [
      "The display is right - estimates are always far from the real answer",
      "The display matches his estimate exactly, so nothing is wrong",
      "The display is about 10 times too big - he likely keyed in an extra zero",
    ],
    answer: "The display is about 10 times too big - he likely keyed in an extra zero",
    hints: [
      "Compare the display with the estimate: 1,446,000 beside 144,000.",
      "One of those numbers has an extra zero.",
      "The real product, 144,600, is close to 144,000 - not to 1,446,000.",
    ],
    wrongFeedback:
      "The exact product is 48,200 x 3 = 144,600, which matches the estimate of 144,000. The display shows 1,446,000 - about 10 times too big - so Jon keyed in an extra zero and should re-enter the calculation.",
  },
  {
    n: 4, type: "short",
    question: "Use a calculator: a stadium in Winnipeg has 32,450 seats. For one game, 28,175 tickets are sold. How many seats stay empty?",
    answer: "4,275", accept: ["4275", "4,275 seats", "4275 seats"],
    hints: [
      "Empty seats are what is left after the sold tickets are taken away.",
      "Subtract on the calculator: 32,450 - 28,175.",
      "32,450 - 28,175 = 4,275 empty seats.",
    ],
    wrongFeedback:
      "Subtract the tickets sold from the total seats: 32,450 - 28,175 = 4,275. Check by adding back: 28,175 + 4,275 = 32,450, so 4,275 seats stay empty.",
  },
  {
    n: 5, type: "short",
    question: "Use a calculator: a plant on Lake Winnipeg packs 15,600 cans of fish per day. It packs for 5 days, then ships out 12,000 cans. How many cans are left at the plant?",
    answer: "66,000", accept: ["66000", "66,000 cans", "66000 cans"],
    hints: [
      "This problem has two steps. First find how many cans are packed in 5 days.",
      "Step 1: 15,600 x 5 = 78,000 cans. Step 2: subtract the 12,000 shipped out.",
      "78,000 - 12,000 = 66,000 cans left.",
    ],
    wrongFeedback:
      "Work in order: first multiply, 15,600 x 5 = 78,000 cans packed. Then subtract what was shipped: 78,000 - 12,000 = 66,000 cans left at the plant.",
  },
  {
    n: 6, type: "mc",
    question: "A population is written in words: two hundred forty-six thousand, three hundred five. Which calculator entry is correct?",
    choices: ["24635", "246305", "2406305", "2463050"],
    answer: "246305",
    hints: [
      "Build the number by place value: 246 thousands, then 305.",
      "Two hundred forty-six thousand is 246,000. Add three hundred five.",
      "246,000 + 305 = 246,305, entered as 246305.",
    ],
    wrongFeedback:
      "Two hundred forty-six thousand, three hundred five is 246,305: the 246 sits in the thousands places and 305 fills the hundreds, tens and ones. Entered without commas it is 246305 - the other entries drop or add digits.",
  },
  {
    n: 7, type: "mc",
    question: "A school sells 450 tickets at $12 each and pays a $300 hall fee on top of what it collects. Which calculator sequence finds the total amount collected plus the fee, in dollars?",
    choices: [
      "450 + 12 + 300",
      "450 x 12 + 300",
      "450 x 300 + 12",
      "12 x 300 - 450",
    ],
    answer: "450 x 12 + 300",
    hints: [
      "First find the ticket money: 450 tickets at $12 each is a multiplication.",
      "Then add the $300 fee to the ticket money.",
      "Multiply first, then add: 450 x 12 + 300.",
    ],
    wrongFeedback:
      "Ticket money comes first: 450 x $12 = $5,400. Then add the fee: $5,400 + $300 = $5,700. So the sequence is 450 x 12 + 300. Adding 450 + 12 would treat the ticket price as a count of tickets.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use a calculator: a Brandon factory made 128,400 bottles in January and 137,250 bottles in February. How many bottles did it make in the two months together?",
    answer: "265,650", accept: ["265650", "265,650 bottles", "265650 bottles"],
    hints: [
      "Together means joining the two monthly totals.",
      "Add on the calculator: 128,400 + 137,250.",
      "128,400 + 137,250 = 265,650 bottles.",
    ],
    wrongFeedback:
      "Add the two months: 128,400 + 137,250 = 265,650. Estimate check: 130,000 + 140,000 = 270,000, and 265,650 is close, so the display is reasonable.",
  },
  {
    n: 9, type: "mc",
    question: "Sam meant to enter 305,400 into a calculator but entered 30,540 instead. How does the entered number compare with the number Sam meant to enter?",
    choices: [
      "It is 10 times smaller",
      "It is 10 times bigger",
      "It is exactly the same number",
      "It is 100 times smaller",
    ],
    answer: "It is 10 times smaller",
    hints: [
      "Count the digits: 305,400 has six digits; 30,540 has five.",
      "Dropping the final zero divides a whole number by 10.",
      "305,400 divided by 30,540 is 10, so the entered number is 10 times smaller.",
    ],
    wrongFeedback:
      "305,400 / 30,540 = 10, so the number Sam entered is 10 times smaller than the one he meant. One missing zero at the end shifts every digit one place - always re-read long entries before pressing equals.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Leah uses a calculator for 9,850 x 12 and the display shows 11,820. Her estimate was 10,000 x 12 = 120,000. Is the display correct?",
    choices: [
      "Yes - 11,820 is the correct product",
      "No - the correct product is 118,200, so the display is missing a zero",
      "Yes - an estimate of 120,000 can never be trusted",
    ],
    answer: "No - the correct product is 118,200, so the display is missing a zero",
    hints: [
      "Compare the display with the estimate: 11,820 beside about 120,000.",
      "Multiply it out: 9,850 x 12 = 9,850 x 10 + 9,850 x 2.",
      "98,500 + 19,700 = 118,200 - the display dropped a zero.",
    ],
    wrongFeedback:
      "The correct product is 9,850 x 12 = 118,200, which matches the estimate of 120,000. The display shows 11,820 - a zero is missing - so Leah should re-enter the calculation.",
  },
];
