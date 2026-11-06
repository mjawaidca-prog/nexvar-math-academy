// Lesson G5U12 L4 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L4)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U12L4_GOAL =
  "I can find missing terms anywhere in an arithmetic sequence - including across a gap of several steps - find a term at a given position using a rule or extension, create new arithmetic sequences from a description, and solve problems involving arithmetic sequences.";

export const G5U12L4_VOCAB = [
  { term: "Gap (in a sequence)", def: "one or more missing terms in a row. The total change across a gap must be shared equally among its steps." },
  { term: "Extend", def: "to continue a sequence beyond its given terms by repeatedly applying the constant difference." },
  { term: "Create a sequence", def: "to build a new sequence from a starting term and a constant difference (or from a rule)." },
];

export const G5U12L4_TEACHING = {
  workedExample:
    "Find the missing terms: 7, __, __, 22. Step 1: Count the STEPS from 7 to 22: 7 -> blank -> blank -> 22 is 3 steps. Step 2: Total change: 22 - 7 = 15. Shared equally over 3 steps: 15 / 3 = 5 per step. The constant difference must be +5. Step 3: Fill: 7, 12, 17, 22. Check: gaps 5, 5, 5 - and the last gap lands exactly on 22, which proves the sharing was right. Say it plainly: a wide gap is just several constant differences stacked. Divide the total change by the number of steps, then walk.",
  selfExplanation: {
    prompt: "In 5, __, __, 20, the per-step change is found by...",
    choices: [
      "20 - 5 = 15, so each step adds 15",
      "(20 - 5) / 3 steps = 5 per step",
      "Each step adds 5 because 5 is the first term",
    ],
    answer: "(20 - 5) / 3 steps = 5 per step",
  },
  paired: "3, __, __, 18 -> total change 15 over 3 steps = 5 per step -> 3, 8, 13, 18",
  faded:
    "\"10, __, __, 25: change 15 over 3 steps = 5 per step, so the terms are 10, 15, ___, 25\" -> 20",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 5, max: 24, step: 1,
      points: [
        { value: 7, label: "7" },
        { value: 12, label: "12" },
        { value: 17, label: "17" },
        { value: 22, label: "22" },
      ],
      jumps: [
        { from: 7, to: 12, label: "+ 5" },
        { from: 12, to: 17, label: "+ 5" },
        { from: 17, to: 22, label: "+ 5" },
      ],
      caption:
        "From 7 to 22 is 3 steps and a total change of 15, shared equally: 15 ÷ 3 = 5 per step. The three equal jumps of +5 fill the blanks — 7, 12, 17, 22 — and the last jump lands exactly on 22.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 20, step: 1,
      points: [
        { value: 3, label: "3" },
        { value: 8, label: "8" },
        { value: 13, label: "13" },
        { value: 18, label: "18" },
      ],
      jumps: [
        { from: 3, to: 8, label: "+ 5" },
        { from: 8, to: 13, label: "+ 5" },
        { from: 13, to: 18, label: "+ 5" },
      ],
      caption:
        "Total change 15 over 3 steps is 5 per step: three equal jumps of +5 give 3, 8, 13, 18.",
    } satisfies VisualSpec,
  },
};

export const G5U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the missing term: 12, __, 22, 27.",
    answer: "17",
    visual: {
      kind: "numberLine",
      min: 5, max: 30, step: 1,
      points: [
        { value: 12, label: "12" },
        { value: 17, label: "?", tone: "attention" },
        { value: 22, label: "22" },
        { value: 27, label: "27" },
      ],
      jumps: [
        { from: 12, to: 27, hops: 3 },
      ],
      caption: "Three equal jumps join the four terms, and the right-hand jumps fix their size. The ? term sits one jump after 12 — and one jump before 22.",
    },
    hints: [
      "Measure a known gap first (27 - 22 or the step pattern at the right end).",
      "The constant difference is +5; the blank is one step after 12.",
      "Add the difference to 12, then check against 22.",
    ],
    wrongFeedback:
      "The term must sit one constant step from BOTH neighbours: blank - 12 must equal 22 - blank; only 17 gives 5 and 5.",
  },
  {
    n: 2, type: "short",
    question: "Find the missing terms: 4, __, __, 16.",
    answer: "8, 12", accept: ["8, 12 (3 steps, total change 12, so +4 per step: 4, 8, 12, 16)"],
    visual: {
      kind: "numberLine",
      min: 0, max: 18, step: 1,
      points: [
        { value: 4, label: "4" },
        { value: 8, label: "?", tone: "attention" },
        { value: 12, label: "?", tone: "attention" },
        { value: 16, label: "16" },
      ],
      jumps: [
        { from: 4, to: 16, hops: 3 },
      ],
      caption: "Three equal jumps carry 4 to 16 — a total change of 12 shared over 3 steps. Divide first, then walk the two ? landings.",
    },
    hints: [
      "How many steps carry you from 4 to 16? (Count the jumps, not the terms.)",
      "Total change 16 - 4 = 12, shared over 3 steps - divide.",
      "Walk forward from 4 by that step size, twice.",
    ],
    wrongFeedback:
      "Filling 8 and 14 (or any pair) breaks a gap - all three gaps must come out equal.",
  },
  {
    n: 3, type: "mc",
    question: "A sequence has the rule term = 8n. The term at position 7 is:",
    choices: ["15", "56", "49", "64"], answer: "56",
    hints: [
      "Substitute position 7 for n - write the multiplication.",
      "term = 8 x 7.",
      "Compute it and match the option.",
    ],
    wrongFeedback:
      "A adds 8 + 7; C is 7 x 7 (the position times itself); D is 8 x 8 (the coefficient times itself) - the rule multiplies the coefficient by the POSITION.",
  },
  {
    n: 4, type: "short",
    question: "A table of values shows - Position: 1, 2, 3, 4, 5 - Term: 3, 6, 9, 12, 15. What is the term at position 6?",
    answer: "18",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "3" },
        { top: "2", bottom: "6" },
        { top: "3", bottom: "9" },
        { top: "4", bottom: "12" },
        { top: "5", bottom: "15" },
      ],
      highlightCol: 4,
      caption: "The table's terms climb by a constant difference — read it off any two neighbouring columns. Position 6 is one step past the last given row.",
    },
    hints: [
      "Read the constant difference off the table's terms.",
      "Position 6 is one step past the last given row.",
      "Add the difference to 15.",
    ],
    wrongFeedback:
      "16 or 21 means the extension used a different step - the constant difference here is +3.",
  },
  {
    n: 5, type: "short",
    question: "A tank holds 100 L of water. It drains 8 L every hour, so the amounts at hours 1, 2, 3, 4 are 92 L, 84 L, 76 L, 68 L. How much water is in the tank after 6 hours?",
    answer: "52 L", accept: ["52", "52 L (hour 5: 60 L, hour 6: 52 L)"],
    visual: {
      kind: "numberLine",
      min: 45, max: 100, step: 5,
      points: [
        { value: 92, label: "92" },
        { value: 84, label: "84" },
        { value: 76, label: "76" },
        { value: 68, label: "68" },
        { value: 60, label: "?", tone: "attention" },
        { value: 52, label: "?", tone: "attention" },
      ],
      jumps: [
        { from: 92, to: 52, hops: 5 },
      ],
      caption: "The tank's hourly amounts shrink by equal jumps. Hour 6 is two jumps past hour 4 — land on the first ? (hour 5) before the second.",
    },
    hints: [
      "The hourly amounts form a decreasing arithmetic sequence - what is subtracted each step?",
      "Extend carefully, writing hour 5 before hour 6.",
      "Subtract 8 from hour 5's amount.",
    ],
    wrongFeedback:
      "44 L is hour 7 - count the extension steps from hour 4 to hour 6 (two steps of -8), not three.",
  },
  {
    n: 6, type: "short",
    question: "Create the sequence described as: start at 30, subtract 6 each step. Write the first five terms.",
    answer: "30, 24, 18, 12, 6",
    hints: [
      "The first term is the start itself: 30. Each next term subtracts 6.",
      "30 - 6 = 24; continue the chain, writing every term.",
      "After the fourth term (12), subtract 6 once more for the fifth.",
    ],
    wrongFeedback:
      "Any term below 0 signals a miscount - the steps are exactly -6, and five terms from 30 land on 6.",
  },
  {
    n: 7, type: "short",
    question: "A sequence has the rule term = n + 25. Find the term at position 30.",
    answer: "55",
    hints: [
      "Substitute position 30 for n.",
      "term = 30 + 25.",
      "Add the two numbers.",
    ],
    wrongFeedback:
      "45 comes from extending 25 + ... check the rule: substitute the position INTO n + 25 - 30 + 25, not 25 + 20.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "In the sequence 9, 15, 21, __, 33, Dev fills the blank with 26 \"because 26 is between 21 and 33.\" Find Dev's mistake and write the correct missing term.",
    answer: "27", accept: ["\"Between\" is not the rule - the gaps must be EQUAL. The constant difference is 15 - 9 = 6 (and 21 - 15 = 6), so the missing term is 21 + 6 = 27. Check from the right: 33 - 27 = 6. Dev's 26 gives gaps of 5 and 7 - not constant."],
    visual: {
      kind: "numberLine",
      min: 5, max: 36, step: 1,
      points: [
        { value: 9, label: "9" },
        { value: 15, label: "15" },
        { value: 21, label: "21" },
        { value: 27, label: "?", tone: "attention" },
        { value: 33, label: "33" },
      ],
      jumps: [
        { from: 9, to: 33, hops: 4 },
      ],
      caption: "Four equal jumps join the five terms. Dev's 26 would make the two jumps around the blank unequal — the ? landing is the one that keeps both jumps the same size as the others.",
    },
    hints: [
      "Measure the known gaps in the sequence - what MUST every gap equal?",
      "The blank is one constant step after 21. Add that step.",
      "Verify from the right neighbour: 33 minus your term must give the same difference.",
    ],
    wrongFeedback:
      "A correct answer must show the gap check on BOTH sides of the blank, not just a number that sits between the neighbours.",
  },
  {
    n: 9, type: "mc",
    question: "Which sequence is arithmetic with constant difference +7?",
    choices: ["1, 8, 15, 22", "7, 14, 28", "3, 10, 18, 25", "40, 33, 27, 20"], answer: "1, 8, 15, 22",
    hints: [
      "Measure ALL the gaps in each option - one broken gap eliminates the option.",
      "Only one option has gaps +7, +7, +7 from start to finish.",
      "Choose it after checking C's middle gap carefully.",
    ],
    wrongFeedback:
      "B's gaps are 7 then 14; C's are 7, 8, 7 - close but broken at the middle gap; D decreases with gaps -7 then -6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In a theatre, row 1 has 10 seats. Each next row has 3 more seats than the row before it. How many seats are in row 8?",
    answer: "31 seats", accept: ["31 seats (rows: 10, 13, 16, 19, 22, 25, 28, 31)", "31"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Row", "Seats"],
      columns: [
        { top: "1", bottom: "10" },
        { top: "2", bottom: "13" },
        { top: "3", bottom: "16" },
        { top: "4", bottom: "19" },
        { top: "8", bottom: "?" },
      ],
      highlightCol: 4,
      caption: "Row 1 starts the table at 10 seats, and each next row adds 3. Row 8 is seven steps from row 1 — extend row by row, writing each count, into the ? column.",
    },
    hints: [
      "Turn the story into a sequence: start (row 1) and constant change per row.",
      "Extend row by row, WRITING each row's seats so no step is skipped: rows 2 and 3 are 13 and 16 - continue.",
      "After row 7's count, add 3 once more for row 8.",
    ],
    wrongFeedback:
      "28 is row 7 - the extension must run the full seven steps from row 1 to row 8; 34 would be row 9.",
  },
];
