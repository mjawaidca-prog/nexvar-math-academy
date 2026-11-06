// Lesson G5U02 L4 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Subtracting the total spent removes exactly what two separate subtractions remove - the grouping changes, the result does not",
      "It is always the shorter method",
      "Combining expenses first works because subtraction can be done in any order",
    ],
    answer: "Subtracting the total spent removes exactly what two separate subtractions remove - the grouping changes, the result does not",
  },
  paired: "A library had 326,480 books, received 48,975 new books, and removed 12,308 damaged ones. How many books does it have now? -> 363,147 (326,480 + 48,975 = 375,455; 375,455 - 12,308 = 363,147)",
  faded:
    "\"A tank holds 750.5 L. 128.275 L is used in the morning and 96.4 L in the afternoon. Used in total: 128.275 + 96.400 = 224.675 L. Left: 750.500 - 224.675 = ___\" -> 525.825 L",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 13000,
      step: 1000,
      start: 12450.75,
      jumps: [
        { from: 12450.75, to: 4175.25, label: "− $8,275.50 equipment" },
        { from: 4175.25, to: 2235, label: "− $1,940.25 paint" },
      ],
      points: [{ value: 2235, label: "$2,235.00 left", tone: "result" }],
      caption:
        "Plan first: both expenses leave the $12,450.75. Hop back by the equipment, then back by the paint, and land on $2,235.00 left — near the estimate of about $2,300, and $2,235.00 + $10,215.75 rebuilds the amount raised.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 320000,
      max: 380000,
      step: 10000,
      start: 326480,
      jumps: [
        { from: 326480, to: 375455, label: "+ 48,975 received" },
        { from: 375455, to: 363147, label: "− 12,308 removed" },
      ],
      points: [{ value: 363147, label: "363,147 books", tone: "result" }],
      caption:
        "One amount arrives, one leaves: hop forward 48,975 to 375,455, then back 12,308. The library now holds 363,147 books.",
    } satisfies VisualSpec,
  },
};

export const G5U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A school raised $9,640.50 for a playground. It spent $5,275.25 on equipment and $1,840.50 on paint and art. How much money is left?",
    answer: "$2,524.75", accept: ["2,524.75", "2524.75", "$2524.75", "$2,524"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 10000,
      step: 1000,
      start: 9640.5,
      jumps: [
        { from: 9640.5, to: 4365.25, label: "− $5,275.25 equipment" },
        { from: 4365.25, to: 2524.75, label: "− $1,840.50 paint" },
      ],
      points: [{ value: 2524.75, label: "?", tone: "attention" }],
      caption:
        "The worked example's plan on the line, with this school's numbers: two amounts leave one fund. Combine the spending or hop back twice — the landing, marked ?, is what is left.",
    },
    hints: [
      "Plan first: what two amounts leave the fund, and what single amount stays? Estimate the answer before computing.",
      "Combine the spending: 5,275.25 + 1,840.50 - align the points (both show hundredths already).",
      "Subtract the combined spending from the amount raised, then inverse-check by adding your answer to the total spent.",
    ],
    wrongFeedback:
      "Plan in story order: combine the spending first (5,275.25 + 1,840.50 = 7,115.75), then subtract from what was raised. If your answer is near $4,365, you subtracted only one expense; inverse-check: your answer + 7,115.75 must rebuild 9,640.50.",
  },
  {
    n: 2, type: "short",
    question: "A ferry carried 128,540 kg of cargo on Monday and 96,875 kg on Tuesday. How much more cargo did it carry on Monday?",
    answer: "31,665 kg", accept: ["31,665", "31665", "31665 kg"],
    visual: {
      kind: "numberLine",
      min: 90000,
      max: 135000,
      step: 5000,
      points: [
        { value: 96875, label: "Tuesday: 96,875 kg", tone: "b" },
        { value: 128540, label: "Monday: 128,540 kg", tone: "a" },
      ],
      bracket: { from: 96875, to: 128540, label: "? kg more" },
      caption:
        "Monday's load and Tuesday's load as two points. 'How much more' asks for the bracket between them — measure the gap, do not recount either load.",
    },
    hints: [
      "\"How much more\" compares two amounts - which operation, and which number goes on top?",
      "Align 128,540 - 96,875. The ones (0 - 5) and thousands (8 - 6 settles) - run the chain where columns won't go.",
      "Subtract right to left and inverse-check by adding your difference to 96,875.",
    ],
    wrongFeedback:
      "'How much more' subtracts, bigger on top: 128,540 - 96,875. The ones and thousands columns need the chain. Inverse-check: your difference + 96,875 must rebuild 128,540.",
  },
  {
    n: 3, type: "mc",
    question: "Sara had $500.00. She bought a jacket for $129.99 and shoes for $89.99. How much money does she have left?",
    choices: ["$280.02", "$290.02", "$279.02", "$370.01"], answer: "$280.02",
    visual: {
      kind: "numberLine",
      min: 250,
      max: 520,
      step: 50,
      start: 500,
      jumps: [
        { from: 500, to: 370.01, label: "− $129.99 jacket" },
        { from: 370.01, to: 280.02, label: "− $89.99 shoes" },
      ],
      points: [{ value: 280.02, label: "?", tone: "attention" }],
      caption:
        "Two purchases leave Sara's $500: hop back by the jacket, then back by the shoes. The landing is marked ? — match it to a choice.",
    },
    hints: [
      "Two purchases leave the $500 - plan: total spent first, or subtract twice? Estimate: she spent about $220, so about $280 should remain - which options are already dead?",
      "Exact spending: 129.99 + 89.99 = 219.98. Option D subtracts only the jacket; option B mis-adds the spending as 209.98.",
      "Subtract the true total spent from 500.00 (annex and run the chain) and match the option.",
    ],
    wrongFeedback:
      "Total spent first: 129.99 + 89.99 = 219.98, and 500.00 - 219.98 = 280.02. Option D subtracts only the jacket; option B mis-adds the spending - the estimate (about $280 left) already rules both out.",
  },
  {
    n: 4, type: "short",
    question: "A tank contains 620.4 L of water. 145.375 L is used in the morning and 87.5 L in the afternoon. How much water remains in the tank?",
    answer: "387.525 L", accept: ["387.525"],
    visual: {
      kind: "numberLine",
      min: 350,
      max: 650,
      step: 25,
      start: 620.4,
      jumps: [
        { from: 620.4, to: 475.025, label: "− 145.375 L morning" },
        { from: 475.025, to: 387.525, label: "− 87.5 L afternoon" },
      ],
      points: [{ value: 387.525, label: "?", tone: "attention" }],
      caption:
        "Two uses leave one tank: hop back 145.375 L, then back 87.5 L more. The landing, marked ?, is the water that remains — check it against the estimate of about 387.",
    },
    hints: [
      "Plan: two amounts leave one tank. Combine the uses, or subtract twice? Estimate: about 620 - 233 = 387.",
      "Annex everything to thousandths: uses are 145.375 and 87.500; the tank is 620.400. Add the uses first.",
      "Subtract the total used from 620.400 (mind the regrouping chain in the decimal columns), then inverse-check.",
    ],
    wrongFeedback:
      "Annex everything to thousandths: the tank is 620.400 and the uses total 145.375 + 87.500 = 232.875. Subtract the total used in one step, then inverse-check against 620.400.",
  },
  {
    n: 5, type: "short",
    question: "A book warehouse held 215,340 books. During the year it received 36,475 new books and removed 9,820 damaged books. How many books does it hold now?",
    answer: "241,995", accept: ["241995"],
    visual: {
      kind: "numberLine",
      min: 200000,
      max: 260000,
      step: 10000,
      start: 215340,
      jumps: [
        { from: 215340, to: 251815, label: "+ 36,475 received" },
        { from: 251815, to: 241995, label: "− 9,820 removed" },
      ],
      points: [{ value: 241995, label: "?", tone: "attention" }],
      caption:
        "Arriving hops forward, leaving hops back — the paired problem's shape with this warehouse's numbers. The final landing is marked ?",
    },
    hints: [
      "One amount arrives, one leaves - two steps. Which happens in your plan first? Estimate: about 215,000 + 36,000 - 10,000 = 241,000.",
      "Step 1: 215,340 + 36,475. Step 2: subtract 9,820 from that result.",
      "Run both algorithms and check the final answer against the estimate.",
    ],
    wrongFeedback:
      "Two steps in story order: arrivals first (215,340 + 36,475 = 251,815), then removals (251,815 - 9,820 = 241,995). Subtracting before adding, or skipping a step, answers a different question.",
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
    wrongFeedback:
      "Undo the addition: the missing number is 700,000 - 246,815. The subtraction chain runs through the zeros. Verify by substitution: your number + 246,815 must give exactly 700,000.",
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
    wrongFeedback:
      "Removed = start - leftover: 850,000 - 376,425. Then verify in the original direction: 850,000 minus your number must leave exactly 376,425.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A parking lot held 1,240 cars. During the day 385 cars left and 278 cars arrived. Noah writes: \"There are now 1,240 - 385 - 278 = 577 cars.\" Find Noah's mistake and give the correct number of cars.",
    answer: "1,133 cars", accept: ["Noah subtracted BOTH changes, but arrivals ADD to the lot. Correct: 1,240 - 385 + 278 = 1,133 cars. (His arithmetic 1,240 - 385 - 278 = 577 is internally fine - the plan was wrong, not the algorithm.)", "1,133"],
    visual: {
      kind: "numberLine",
      min: 500,
      max: 1300,
      step: 100,
      start: 1240,
      jumps: [{ from: 1240, to: 855, label: "− 385 left" }, { from: 855, to: 1133, label: "+ 278 arrived" }],
      points: [{ value: 1133, label: "?", tone: "attention" }],
      caption:
        "Picture the lot: leaving hops BACK, arriving hops FORWARD. Noah hopped back twice — the second hop on this line points the way arrivals must go.",
    },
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
    visual: {
      kind: "numberLine",
      min: 3000,
      max: 6600,
      step: 100,
      start: 3482.75,
      jumps: [{ from: 3482.75, to: 6399.25, label: "+ 2,916.5 km Tuesday" }],
      points: [{ value: 6399.25, label: "?", tone: "attention" }],
      caption:
        "Monday's distance, then one long hop for Tuesday's. The landing, marked ?, is the two days together — check it against the estimate of about 6,400 km.",
    },
    hints: [
      "Total distance - add. Estimate: about 3,500 + 2,900 = 6,400.",
      "Annex: 3,482.75 + 2,916.50. Tenths 7 + 5 = 12 - regroup a whole kilometre into the ones.",
      "Finish the addition and compare with the estimate.",
    ],
    wrongFeedback:
      "Annex to hundredths: 3,482.75 + 2,916.50. The tenths regroup (7 + 5 = 12) carries a whole kilometre into the ones column - dropping it leaves the total exactly 1 km short.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A charity's goal is $1,000,000. It has raised $486,275.50 from events and $298,140.75 from donations. How much more must it raise to reach the goal?",
    answer: "$215,583.75", accept: ["215,583.75", "215583.75", "$215583.75"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1050000,
      step: 100000,
      jumps: [
        { from: 0, to: 486275.5, label: "+ $486,275.50 events" },
        { from: 486275.5, to: 784416.25, label: "+ $298,140.75 donations" },
      ],
      points: [{ value: 1000000, label: "goal: $1,000,000" }],
      bracket: { from: 784416.25, to: 1000000, label: "still needed: ?" },
      caption:
        "Two hops build everything raised so far; the bracket from there to the $1,000,000 goal is the question. Its length — marked ? — is how much more must be raised.",
    },
    hints: [
      "Plan: how much is raised in total, and what does \"how much more\" ask you to compare? Estimate: raised is about 486,000 + 298,000 = 784,000, so the gap is about 216,000.",
      "Step 1: add the two raised amounts (align the cents). Step 2: the goal minus the total raised.",
      "Run both steps with the standard algorithms; inverse-check step 2 by adding your gap to the total raised - it must rebuild exactly $1,000,000.",
    ],
    wrongFeedback:
      "Two steps, in story order: total raised first ($486,275.50 + $298,140.75 = $784,416.25), then the gap to the goal. $1,000,000 - $784,416.25 = $215,583.75 - inverse-check by adding the gap back to the total raised.",
  },
];
