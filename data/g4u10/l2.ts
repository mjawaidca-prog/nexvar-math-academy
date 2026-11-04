// Lesson G4U10 L2 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";

export const G4U10L2_GOAL =
  "I can recognize and build a geometric sequence - where each term comes from multiplying the term before by the same number every time - and I can tell it apart from an arithmetic sequence.";

export const G4U10L2_VOCAB = [
  { term: "Geometric sequence", def: "a sequence where each term is found by MULTIPLYING the term before by the same number every step." },
  { term: "Multiplier", def: "the constant number you multiply by at each step (the geometric sequence's constant change)." },
  { term: "Doubling", def: "multiplying by 2 each step: each term is twice the one before." },
  { term: "Halving", def: "dividing by 2 each step: each term is half the one before. Halving is still a constant multiplicative change." },
];

export const G4U10L2_TEACHING = {
  workedExample:
    "Read the sequence: 3, 6, 12, 24, 48. Step 1: Try the L1 test - gaps: 6 - 3 = 3; 12 - 6 = 6; 24 - 12 = 12. The gaps are NOT constant, so this is not arithmetic. Step 2: Try multiplying: 3 x 2 = 6; 6 x 2 = 12; 12 x 2 = 24; 24 x 2 = 48. The multiplier is x2 at every step. Step 3: This is a geometric sequence: initial term 3, constant change multiply by 2. Say it plainly: arithmetic = same ADD every step; geometric = same MULTIPLY every step. One more fact from the curriculum: a geometric sequence never starts at 0 - multiplying 0 by anything stays 0, so the sequence could never grow.",
  selfExplanation: {
    prompt: "To decide whether a sequence is geometric, you check...",
    choices: [
      "Whether the gaps are all equal",
      "Whether each term is the term before times the SAME number, at every step",
    ],
    answer: "Whether each term is the term before times the SAME number, at every step",
  },
  paired: "Find the multiplier and the next term: 2, 6, 18, 54, ___ -> Multiplier x3; next term 162 (54 x 3)",
  faded:
    "\"Sequence: 4, 12, 36, 108. Each term is the one before x ___. The next term is 108 x ___ = ___\" -> 3; 3; 324",
};

export const G4U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the sequence 2, 4, 8, 16, ___?",
    answer: "32",
    hints: [
      "Test the change: are the gaps constant, or is the multiplier constant?",
      "Gaps grow (2, 4, 8), but each term is the one before x 2.",
      "Multiply the last given term by the multiplier: 16 x 2 - finish it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write the first five terms of the geometric sequence with initial term 2 and multiplier x3.",
    answer: "2, 6, 18, 54, 162",
    hints: [
      "Start at 2; each step multiplies - by what?",
      "2 x 3 = 6; 6 x 3 = 18; keep the same multiplier.",
      "Multiply by 3 four times in total and write the five terms in order.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "What is the constant change in the sequence 3, 6, 12, 24?",
    choices: ["Add 3 each time", "Multiply by 2 each time", "Add 6 each time", "Multiply by 3 each time"], answer: "Multiply by 2 each time",
    hints: [
      "First run the gap test - are the gaps the same?",
      "Gaps are 3, 6, 12 - not constant. Now run the multiplier test on 3 -> 6.",
      "The same multiplier works at every step - choose its description.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Each time you fold a sheet of paper in half, the number of layers doubles. Before any fold there is 1 layer. After 1 fold: 2 layers; after 2 folds: 4 layers; after 3 folds: 8 layers. How many layers are there after 4 folds?",
    answer: "16 layers", accept: ["16"],
    hints: [
      "The layer counts form a sequence - what kind of change?",
      "Each count is the one before x 2.",
      "The 4-fold count is the 3-fold count multiplied by the constant multiplier - compute it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Find the missing term: 4, 12, ___, 108, 324.",
    answer: "36",
    hints: [
      "Multiplier first: how do you get from 4 to 12?",
      "12 / 4 = 3, and 324 / 108 = 3 confirms multiplier x3.",
      "Missing term = 12 x 3 - then check: your answer x 3 must give 108.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Continue the halving sequence: 96, 48, 24, ___, ___.",
    answer: "12; 6", accept: ["12, 6"],
    hints: [
      "What is the constant multiplicative change here?",
      "Each term is half the one before: 24 / 2 for the first blank.",
      "Halve once for the first blank, then halve that result for the second.",
    ],
  },
  {
    n: 7, type: "short",
    question: "One person hears a rumour. That person tells 3 people. Each of those people tells 3 new people, and so on. The counts go 1, 3, 9, 27, ... How many NEW people hear the rumour in the next round?",
    answer: "81 people", accept: ["81"],
    hints: [
      "What is the multiplier in 1, 3, 9, 27?",
      "Each round multiplies the count by 3.",
      "Next count = 27 x 3 - compute it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"2, 4, 6, 8 is a geometric sequence, because the terms keep growing in the same way.\" Find Sara's mistake.",
    answer: "It is arithmetic, not geometric - the gaps are constant (+2), not the multiplier",
    accept: ["The terms grow by ADDING 2 each time - the gaps are constant (+2), which makes the sequence ARITHMETIC. In a geometric sequence the MULTIPLIER must be constant: here 4 / 2 = 2 but 6 / 4 is not 2 (and 8 / 6 is not 2 either), so there is no constant multiplier. \"Growing steadily\" is not enough - the kind of change decides the type."],
    hints: [
      "Run both tests on Sara's sequence: gaps first, then multipliers.",
      "Gaps: all +2. Multipliers: 4 / 2 = 2, but the next step 4 -> 6 does not multiply by 2.",
      "Sara's error mixes up the two kinds of constant change - name which type this sequence truly is and why.",
    ],
    wrongFeedback:
      "Steady ADDING is arithmetic. Geometric needs a steady MULTIPLIER. Run both tests: check the gaps, then check the multipliers - only one test will pass at every step.",
  },
  {
    n: 9, type: "mc",
    question: "Which sequence is geometric?",
    choices: ["5, 8, 11, 14", "7, 14, 28, 56", "100, 90, 80, 70", "1, 2, 3, 4"], answer: "7, 14, 28, 56",
    hints: [
      "Run the multiplier test on each choice; three of them are adding/subtracting patterns.",
      "A is +3, C is -10, D is +1 - all arithmetic.",
      "One choice multiplies by the same number (x2) at every step - find it.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five terms of the geometric sequence with initial term 3 and multiplier x4.",
    answer: "3, 12, 48, 192, 768",
    hints: [
      "Start at 3; each step multiplies by the same number - which?",
      "3 x 4 = 12; 12 x 4 = 48; the multiplier never changes.",
      "Multiply by 4 four times in total (use your 3-digit x 1-digit multiplication for the last steps) and write the five terms.",
    ],
  },
];
