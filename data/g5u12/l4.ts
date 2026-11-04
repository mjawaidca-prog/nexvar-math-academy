// Lesson G5U12 L4 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L4)
import type { PracticeItem } from "../u04";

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
    ],
    answer: "(20 - 5) / 3 steps = 5 per step",
  },
  paired: "3, __, __, 18 -> total change 15 over 3 steps = 5 per step -> 3, 8, 13, 18",
  faded:
    "\"10, __, __, 25: change 15 over 3 steps = 5 per step, so the terms are 10, 15, ___, 25\" -> 20",
};

export const G5U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the missing term: 10, __, 20, 25.",
    answer: "15",
    hints: [
      "Measure a known gap first (25 - 20 or the step pattern at the right end).",
      "The constant difference is +5; the blank is one step after 10.",
      "Add the difference to 10, then check against 20.",
    ],
    wrongFeedback:
      "The term must sit one constant step from BOTH neighbours: blank - 10 must equal 20 - blank; only 15 gives 5 and 5.",
  },
  {
    n: 2, type: "short",
    question: "Find the missing terms: 4, __, __, 16.",
    answer: "8, 12", accept: ["8, 12 (3 steps, total change 12, so +4 per step: 4, 8, 12, 16)"],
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
    hints: [
      "Turn the story into a sequence: start (row 1) and constant change per row.",
      "Extend row by row, WRITING each row's seats so no step is skipped: rows 2 and 3 are 13 and 16 - continue.",
      "After row 7's count, add 3 once more for row 8.",
    ],
    wrongFeedback:
      "28 is row 7 - the extension must run the full seven steps from row 1 to row 8; 34 would be row 9.",
  },
];
