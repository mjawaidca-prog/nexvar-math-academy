// Lesson G5U02 L4 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";

export const G5U02L4_GOAL =
  "I can solve multi-step addition and subtraction problems - money, mass, and distance - by planning the steps, estimating first, computing with the standard algorithms, and finding missing numbers by undoing operations.";

export const G5U02L4_VOCAB = [
  { term: "Multi-step problem", def: "a problem needing two or more operations in sequence, where the answer to one step feeds the next." },
  { term: "Unknown value", def: "a missing number in an equation, found by undoing: if the unknown + 246,815 = 700,000, then the unknown = 700,000 - 246,815." },
  { term: "Strategy", def: "a chosen plan: which operations, in which order, and what estimate will check them." },
  { term: "Reasonable", def: "the clinic's standing test (from L3): the final answer must sit close to the estimate made before computing." },
];

export const G5U02L4_TEACHING = {
  workedExample:
    "A school raised $12,450.75 for a playground. It spent $8,275.50 on equipment and $1,940.25 on paint and art. How much money is left? Step 1 (plan): left = raised - (equipment + paint). Two roads: combine spending first, or subtract twice. Road 1 has one addition and one subtraction - take it. Step 2 (estimate): raised is about 12,500; spending is about 8,300 + 1,900 = 10,200; left is about 2,300. Step 3 (compute): spending: 8,275.50 + 1,940.25 = 10,215.75. Left: 12,450.75 - 10,215.75 = 2,235.00. Step 4 (check): estimate said about 2,300. Inverse check: 2,235.00 + 10,215.75 = 12,450.75.",
  selfExplanation: {
    prompt: "Combining the two expenses before subtracting works because...",
    choices: [
      "Subtracting the total spent removes exactly what the two separate subtractions remove - addition and subtraction of the same parts in a different grouping give the same result",
      "It is always the shorter method",
    ],
    answer: "Subtracting the total spent removes exactly what the two separate subtractions remove - addition and subtraction of the same parts in a different grouping give the same result",
  },
  paired: "A library had 326,480 books, received 48,975 new books, and removed 12,308 damaged ones. How many books does it have now? -> 363,147 (326,480 + 48,975 = 375,455; 375,455 - 12,308 = 363,147)",
  faded:
    "\"A tank holds 750.5 L. 128.275 L is used in the morning and 96.4 L in the afternoon. Used in total: 128.275 + 96.400 = 224.675 L. Left: 750.500 - 224.675 = ___\" -> 525.825 L",
};

export const G5U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A school raised $12,450.75 for a playground. It spent $8,275.50 on equipment and $1,940.25 on paint and art. How much money is left?",
    answer: "$2,235.00", accept: ["2,235.00", "2235.00", "$2235.00", "$2,235"],
    hints: [
      "Plan first: what two amounts leave the fund, and what single amount stays? Estimate the answer before computing.",
      "Combine the spending: 8,275.50 + 1,940.25 - align the points (both show hundredths already).",
      "Subtract the combined spending from the amount raised, then inverse-check by adding your answer to the total spent.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A ferry carried 128,540 kg of cargo on Monday and 96,875 kg on Tuesday. How much more cargo did it carry on Monday?",
    answer: "31,665 kg", accept: ["31,665", "31665", "31665 kg"],
    hints: [
      "\"How much more\" compares two amounts - which operation, and which number goes on top?",
      "Align 128,540 - 96,875. The ones (0 - 5) and thousands (8 - 6 settles) - run the chain where columns won't go.",
      "Subtract right to left and inverse-check by adding your difference to 96,875.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Sara had $500.00. She bought a jacket for $129.99 and shoes for $89.99. How much money does she have left?",
    choices: ["$280.02", "$290.02", "$279.02", "$370.01"], answer: "$280.02",
    hints: [
      "Two purchases leave the $500 - plan: total spent first, or subtract twice? Estimate: she spent about $220, so about $280 should remain - which options are already dead?",
      "Exact spending: 129.99 + 89.99 = 219.98. Option D subtracts only the jacket; option B mis-adds the spending as 209.98.",
      "Subtract the true total spent from 500.00 (annex and run the chain) and match the option.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A tank contains 750.5 L of water. 128.275 L is used in the morning and 96.4 L in the afternoon. How much water remains in the tank?",
    answer: "525.825 L", accept: ["525.825"],
    hints: [
      "Plan: two amounts leave one tank. Combine the uses, or subtract twice? Estimate: about 750 - 225 = 525.",
      "Annex everything to thousandths: uses are 128.275 and 96.400; the tank is 750.500. Add the uses first.",
      "Subtract the total used from 750.500 (mind the regrouping chain in the decimal columns), then inverse-check.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A book warehouse held 326,480 books. During the year it received 48,975 new books and removed 12,308 damaged books. How many books does it hold now?",
    answer: "363,147", accept: ["363147"],
    hints: [
      "One amount arrives, one leaves - two steps. Which happens in your plan first? Estimate: about 326,000 + 49,000 - 12,000 = 363,000.",
      "Step 1: 326,480 + 48,975. Step 2: subtract 12,308 from that result.",
      "Run both algorithms and check the final answer against the estimate.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Find the missing number: ___ + 246,815 = 700,000.",
    answer: "453,185", accept: ["453185"],
    hints: [
      "Is the missing number bigger or smaller than 700,000? Something was added to it to reach 700,000.",
      "Undo the addition with subtraction: the missing number = 700,000 - 246,815.",
      "Run the subtraction (the chain through the zeros), then verify by putting your number back into the equation.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: 850,000 - ___ = 376,425.",
    answer: "473,575", accept: ["473575"],
    hints: [
      "The missing number is the amount REMOVED from 850,000. If you knew the removed part and the leftover, how are they related to the start?",
      "Removed = start - leftover: the missing number = 850,000 - 376,425.",
      "Run the subtraction, then verify: 850,000 minus your number must give exactly 376,425.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A parking lot held 1,240 cars. During the day 385 cars left and 278 cars arrived. Noah writes: \"There are now 1,240 - 385 - 278 = 577 cars.\" Find Noah's mistake and give the correct number of cars.",
    answer: "1,133 cars", accept: ["Noah subtracted BOTH changes, but arrivals ADD to the lot. Correct: 1,240 - 385 + 278 = 1,133 cars. (His arithmetic 1,240 - 385 - 278 = 577 is internally fine - the plan was wrong, not the algorithm.)", "1,133"],
    hints: [
      "Picture the lot: cars leaving shrink it; cars arriving do what to it?",
      "One of Noah's two operations points the wrong way. Which one - and what sign should it carry?",
      "Rewrite the plan with the correct signs, compute step by step (subtract the leavers first, then add the arrivals), and state the result.",
    ],
    wrongFeedback:
      "Read the story, not the numbers. Leaving subtracts; arriving adds. Noah's arithmetic was perfect and his answer was still wrong - the plan is a step of the work, and it gets checked like one.",
  },
  {
    n: 9, type: "short",
    question: "An airplane flew 3,482.75 km on Monday and 2,916.5 km on Tuesday. How many kilometres did it fly in the two days?",
    answer: "6,399.25 km", accept: ["6,399.25", "6399.25"],
    hints: [
      "Total distance - add. Estimate: about 3,500 + 2,900 = 6,400.",
      "Annex: 3,482.75 + 2,916.50. Tenths 7 + 5 = 12 - regroup a whole kilometre into the ones.",
      "Finish the addition and compare with the estimate.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A charity's goal is $1,000,000. It has raised $486,275.50 from events and $298,140.75 from donations. How much more must it raise to reach the goal?",
    answer: "$215,583.75", accept: ["215,583.75", "215583.75", "$215583.75"],
    hints: [
      "Plan: how much is raised in total, and what does \"how much more\" ask you to compare? Estimate: raised is about 486,000 + 298,000 = 784,000, so the gap is about 216,000.",
      "Step 1: add the two raised amounts (align the cents). Step 2: the goal minus the total raised.",
      "Run both steps with the standard algorithms; inverse-check step 2 by adding your gap to the total raised - it must rebuild exactly $1,000,000.",
    ],
  },
];
