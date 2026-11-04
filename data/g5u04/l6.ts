// Lesson G5U04 L6 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";

export const G5U04L6_GOAL =
  "I can choose the right operation for a story, solve it with the standard algorithms - including two-step problems - and prove my answer with an inverse operation or an estimate.";

export const G5U04L6_VOCAB = [
  { term: "Two-step problem", def: "a story that needs two operations: the answer to step 1 becomes a number in step 2." },
  { term: "Inverse operation", def: "the operation that undoes another: multiplication checks division, division checks multiplication." },
  { term: "Known part / unknown part", def: "in a story, decide what you KNOW (the total? the group size? the number of groups?) before choosing an operation." },
];

export const G5U04L6_TEACHING = {
  workedExample:
    "A printer prints 138 pages in one hour. How many pages in 47 hours? Step 1: Read the structure: I KNOW the group size (138 pages per hour) and the number of groups (47 hours). The UNKNOWN is the total, so multiply. Step 2: 138 x 47 with the algorithm: Row 1: 138 x 7 = 966; Row 2: 138 x 40 = 5,520. Total: 6,486 pages. Step 3: Check with an estimate: 140 x 50 = 7,000 - 6,486 is the right size. Say it plainly: multiplication builds a total from equal groups; division splits a total or finds a group size. Name what the story hands you and what it asks for BEFORE you compute anything.",
  selfExplanation: {
    prompt: "\"924 students split into classes of 6\" - which operation, and why?",
    choices: [
      "Division - the total and the group size are known; the number of groups is unknown",
      "Multiplication - because the numbers are big",
    ],
    answer: "Division - the total and the group size are known; the number of groups is unknown",
  },
  paired: "A ferry carries 864 passengers equally over 8 trips. How many passengers per trip? -> Total known, number of groups known, group size unknown, so divide: 864 / 8 = 108 per trip.",
  faded:
    "\"693 students, 7 buses, equal loads: operation is ___; 693 / 7 = ___\" -> division; 99",
};

export const G5U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 206 x 34 with the standard algorithm.",
    answer: "7,004", accept: ["7004", "7,004 (rows 824 and 6,180)"],
    hints: [
      "Set up two rows: x 4 and x 30.",
      "Row 1: 206 x 4 = 824. Row 2: placeholder 0, then 206 x 3.",
      "Row 2 is 6,180; add the rows.",
    ],
    wrongFeedback:
      "Two rows: 206 x 4, then 206 x 30 with the placeholder zero. Mind the zeros inside 206 - they hold places in both rows.",
  },
  {
    n: 2, type: "short",
    question: "Compute 924 / 4 and check by multiplying.",
    answer: "231", accept: ["231 (check 231 x 4 = 924)"],
    hints: [
      "Share by place value: hundreds first.",
      "9 / 4 = 2 r 1, so the tens step is 12 / 4.",
      "Quotient digits 2, 3, 1; check by multiplying by 4.",
    ],
    wrongFeedback:
      "Share by place value: 9 / 4 = 2 r 1, giving 12 tens; 12 / 4 = 3, giving 4 ones; 4 / 4 = 1. Multiply your quotient by 4 to prove it.",
  },
  {
    n: 3, type: "short",
    question: "A library has 48 shelves with 125 books on each shelf. How many books is that in total?",
    answer: "6,000 books", accept: ["6,000", "6000 books"],
    hints: [
      "Name the knowns: groups (48) and group size (125). The unknown is the total.",
      "Choose the friendlier order: 125 x 48. Rows: x 8 and x 40.",
      "Rows are 1,000 and 5,000; add.",
    ],
    wrongFeedback:
      "Total unknown, groups and group size known - multiply. 125 x 48 is friendlier: 125 x 8 = 1,000 and 125 x 40 = 5,000.",
  },
  {
    n: 4, type: "short",
    question: "Mina saves the same amount every month and has $864 after 6 months. How much does she save each month?",
    answer: "$144 per month", accept: ["144", "$144"],
    hints: [
      "What is unknown - the total, or the amount in each month?",
      "The total ($864) is split into 6 equal parts: divide.",
      "864 / 6 = 144; check 144 x 6.",
    ],
    wrongFeedback:
      "The total and the number of months are known; the monthly amount is unknown - divide the total by 6. Prove it by multiplying back.",
  },
  {
    n: 5, type: "mc",
    question: "693 students ride 7 buses with equal loads. Which calculation finds the load per bus?",
    choices: ["693 x 7", "693 / 7", "7 / 693", "693 - 7"], answer: "693 / 7",
    hints: [
      "Decide the story structure first, then pick the option.",
      "Splitting 693 into 7 equal groups is division, total first.",
      "The second option - and as a bonus, the load works out to 99.",
    ],
    wrongFeedback:
      "Picture it: a big total being SPLIT into 7 equal parts. Splitting a known total is division - the total goes first.",
  },
  {
    n: 6, type: "short",
    question: "Compute 355 x 26 with the standard algorithm.",
    answer: "9,230", accept: ["9230", "9,230 (rows 2,130 and 7,100)"],
    hints: [
      "Write the rows before computing: x 6 and x 20.",
      "Row 1: 355 x 6 - regroup twice (6 x 5 = 30; 6 x 5 = 30 + 3; 6 x 3 = 18 + 3).",
      "Row 1 is 2,130, row 2 is 7,100; add them.",
    ],
    wrongFeedback:
      "Row 1: 355 x 6 = 2,130. Row 2: 355 x 20 - placeholder zero, then 355 x 2 = 710, worth 7,100. Add the rows.",
  },
  {
    n: 7, type: "short",
    question: "A farm packs 24 boxes with 36 eggs in each box, then repacks all the eggs into cartons of 8. How many cartons are filled?",
    answer: "108 cartons", accept: ["108", "108 cartons (24 x 36 = 864; 864 / 8 = 108)"],
    hints: [
      "Underline the final question: cartons. What do you need before you can count cartons?",
      "The total eggs: 24 x 36. Then divide by the carton size, 8.",
      "Total 864; 864 / 8 = 108 cartons.",
    ],
    wrongFeedback:
      "Two steps: first build the total number of eggs (multiply), then split that total into cartons of 8 (divide). The division cannot start until the multiplication finishes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 714 / 6, Rosa gets 109. Check her answer by multiplying, find her mistake, and give the correct quotient.",
    answer: "119", accept: ["Check: 109 x 6 = 654, not 714 - Rosa is wrong. She shared 71 tens as \"10\" instead of 11 (71 / 6 = 11 r 5), losing a ten. Correct quotient: 119 (119 x 6 = 714).", "Correct quotient 119"],
    hints: [
      "Run the check: 109 x 6.",
      "654 is not 714. Now redo the tens step of 714 / 6: 71 / 6.",
      "71 / 6 = 11 r 5, then 54 / 6 = 9 - the quotient is 119; verify 119 x 6.",
    ],
    wrongFeedback:
      "Multiply Rosa's 109 by 6 first - it does not rebuild 714. Now redo the tens step of the real division: what is 71 / 6, exactly?",
  },
  {
    n: 9, type: "short",
    question: "A printing press runs 47 hours and prints 138 pages every hour. How many pages does it print in total?",
    answer: "6,486 pages", accept: ["6,486", "6486 pages"],
    hints: [
      "Identify the structure: is a total being built or split?",
      "Built: 138 x 47. Estimate 140 x 50 first to fence the answer.",
      "Rows 966 and 5,520; total sits sensibly under 7,000.",
    ],
    wrongFeedback:
      "This is the Chunk A structure: group size x number of groups. Rows: 138 x 7, then 138 x 40. Estimate first (140 x 50 = 7,000) so you can sanity-check your total.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A club buys 15 crates of 24 water bottles and shares all the bottles equally among 5 teams. How many bottles does each team get? Show BOTH steps.",
    answer: "72 bottles per team", accept: ["Step 1: 15 x 24 = 360 bottles. Step 2: 360 / 5 = 72 bottles per team.", "72"],
    hints: [
      "Find the final question: bottles per team. What must exist before sharing?",
      "The total: crates x bottles per crate.",
      "15 x 24 = 360; then 360 / 5 = 72 per team.",
    ],
    wrongFeedback:
      "What is the final question asking for - bottles per team. To share, you need a total first: where does the total come from? Show the multiplication, then the division.",
  },
];
