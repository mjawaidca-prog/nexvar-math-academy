// Lesson G5U04 L6 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Subtraction - the students are taken away 6 at a time until none are left",
    ],
    answer: "Division - the total and the group size are known; the number of groups is unknown",
  },
  paired: "A ferry carries 864 passengers equally over 8 trips. How many passengers per trip? -> Total known, number of groups known, group size unknown, so divide: 864 / 8 = 108 per trip.",
  faded:
    "\"693 students, 7 buses, equal loads: operation is ___; 693 / 7 = ___\" -> division; 99",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "mul", top: "138", bottom: "47", result: "6486" },
      caption:
        "The story hands over the group size (138 pages per hour) and the number of groups (47 hours); the total is unknown, so multiply. Row 1: 138 × 7 = 966. Row 2: 138 × 40 = 5,520. Total: 6,486 pages — the right size against the estimate 140 × 50 = 7,000.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 900,
      step: 100,
      start: 0,
      jumps: [{ from: 0, to: 864, label: "8 trips", hops: 8 }],
      points: [{ value: 864, label: "864 passengers" }],
      caption:
        "864 passengers carried in 8 equal trips: 8 equal hops land exactly on 864. One hop's length is the load per trip — the total and the number of groups are known, the group size is the hop.",
    } satisfies VisualSpec,
  },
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
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1000,
      step: 100,
      start: 0,
      jumps: [{ from: 0, to: 924, label: "4 equal shares", hops: 4 }],
      points: [{ value: 924, label: "924" }],
      caption:
        "924 split into 4 equal hops. One hop is the quotient — find it, then prove it by multiplying your hop length by 4.",
    },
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
    question: "A library has 36 shelves with 125 books on each shelf. How many books is that in total?",
    answer: "4,500 books", accept: ["4,500", "4500 books"],
    hints: [
      "Name the knowns: groups (36) and group size (125). The unknown is the total.",
      "Choose the friendlier order: 125 x 36. Rows: x 6 and x 30.",
      "Rows are 750 and 3,750; add.",
    ],
    wrongFeedback:
      "Total unknown, groups and group size known - multiply. 125 x 36 is friendlier: 125 x 6 = 750 and 125 x 30 = 3,750.",
  },
  {
    n: 4, type: "short",
    question: "Mina saves the same amount every month and has $864 after 6 months. How much does she save each month?",
    answer: "$144 per month", accept: ["144", "$144"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 900,
      step: 100,
      start: 0,
      jumps: [{ from: 0, to: 864, label: "6 months", hops: 6 }],
      points: [{ value: 864, label: "$864" }],
      caption:
        "$864 built from 6 equal monthly hops. The total and the number of months are known; one hop — the monthly saving — is what the question asks for.",
    },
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
    question: "756 students ride 8 buses with equal loads. Which calculation finds the load per bus?",
    choices: ["756 x 8", "756 / 8", "8 / 756", "756 - 8"], answer: "756 / 8",
    hints: [
      "Decide the story structure first, then pick the option.",
      "Splitting 756 into 8 equal groups is division, total first.",
      "The second option - and as a bonus, the load works out to 94 r 4, so equal whole loads would need the story to say how leftovers ride; the calculation asked for is still the division.",
    ],
    wrongFeedback:
      "Picture it: a big total being SPLIT into 8 equal parts. Splitting a known total is division - the total goes first.",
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
    visual: {
      kind: "numberLine",
      min: 0,
      max: 900,
      step: 100,
      start: 0,
      jumps: [{ from: 0, to: 864, label: "cartons of 8", hops: 8 }],
      points: [{ value: 864, label: "864 eggs" }],
      caption:
        "Step 2 of the plan: once the multiplication has built the total — 864 eggs — it is split into hops of 8. Count the hops: that count is the cartons filled.",
    },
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
    question: "A printing press runs 36 hours and prints 152 pages every hour. How many pages does it print in total?",
    answer: "5,472 pages", accept: ["5,472", "5472 pages"],
    hints: [
      "Identify the structure: is a total being built or split?",
      "Built: 152 x 36. Estimate 150 x 40 first to fence the answer.",
      "Rows 912 and 4,560; total sits sensibly under 6,000.",
    ],
    wrongFeedback:
      "Group size x number of groups builds the total. Rows: 152 x 6, then 152 x 30. Estimate first (150 x 40 = 6,000) so you can sanity-check your total.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A club buys 15 crates of 24 water bottles and shares all the bottles equally among 5 teams. How many bottles does each team get? Show BOTH steps.",
    answer: "72 bottles per team", accept: ["Step 1: 15 x 24 = 360 bottles. Step 2: 360 / 5 = 72 bottles per team.", "72"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 400,
      step: 50,
      start: 0,
      jumps: [{ from: 0, to: 360, label: "5 teams", hops: 5 }],
      points: [{ value: 360, label: "360 bottles" }],
      caption:
        "Step 2 of the plan: the total from step 1 — 15 × 24 = 360 bottles — split into 5 equal hops, one per team. One hop's length is each team's share; both steps must be shown.",
    },
    hints: [
      "Find the final question: bottles per team. What must exist before sharing?",
      "The total: crates x bottles per crate.",
      "15 x 24 = 360; then 360 / 5 = 72 per team.",
    ],
    wrongFeedback:
      "What is the final question asking for - bottles per team. To share, you need a total first: where does the total come from? Show the multiplication, then the division.",
  },
];
