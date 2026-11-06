// Lesson G4U10 L2 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
    "Read the sequence: 3, 6, 12, 24, 48. Step 1: Try the L1 test - gaps: 6 - 3 = 3; 12 - 6 = 6; 24 - 12 = 12; 48 - 24 = 24. The gaps are NOT constant, so this is not arithmetic. Step 2: Try multiplying: 3 x 2 = 6; 6 x 2 = 12; 12 x 2 = 24; 24 x 2 = 48. The multiplier is x2 at every step. Step 3: This is a geometric sequence: initial term 3, constant change multiply by 2. Say it plainly: arithmetic = same ADD every step; geometric = same MULTIPLY every step. One more fact: a geometric sequence that starts at 0 can never leave 0 - multiplying 0 by anything stays 0, so every term would be 0. That is why our geometric sequences start at a number other than 0.",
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
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 1, max: 50, start: 3,
      points: [
        { value: 3, label: "3 — initial term" },
        { value: 6, label: "6" },
        { value: 12, label: "12" },
        { value: 24, label: "24" },
        { value: 48, label: "48" },
      ],
      jumps: [
        { from: 3, to: 6, label: "×2" },
        { from: 6, to: 12, label: "×2" },
        { from: 12, to: 24, label: "×2" },
        { from: 24, to: 48, label: "×2" },
      ],
      caption: "The gaps grow — 3, 6, 12 — so this is not arithmetic. The multiplier is ×2 at every step: a geometric sequence. Watch the landings spread further and further apart.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 164, start: 2,
      points: [
        { value: 2, label: "2" },
        { value: 6, label: "6" },
        { value: 18, label: "18" },
        { value: 54, label: "54" },
        { value: 162, label: "162", tone: "result" },
      ],
      jumps: [
        { from: 2, to: 6, label: "×3" },
        { from: 6, to: 18, label: "×3" },
        { from: 18, to: 54, label: "×3" },
        { from: 54, to: 162, label: "×3" },
      ],
      caption: "Multiplier ×3 at every step, so the next term is 54 × 3 = 162.",
    } satisfies VisualSpec,
  },
};

export const G4U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the sequence 2, 4, 8, 16, ___?",
    answer: "32",
    visual: {
      kind: "numberLine",
      min: 0, max: 34,
      points: [
        { value: 2, label: "2" },
        { value: 4, label: "4" },
        { value: 8, label: "8" },
        { value: 16, label: "16" },
        { value: 32, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 2, to: 16, hops: 3 }],
      caption: "The gaps are not constant — they grow. Test the multiplier instead: it is the same at every step. One more step of it lands on ?.",
    },
    hints: [
      "Test the change: are the gaps constant, or is the multiplier constant?",
      "Gaps grow (2, 4, 8), but each term is the one before x 2.",
      "Multiply the last given term by the multiplier: 16 x 2 - finish it.",
    ],
    wrongFeedback:
      "The gaps grow (2, 4, 8), but the multiplier is constant: each term is the one before x 2. Next term: 16 x 2 = 32.",
  },
  {
    n: 2, type: "short",
    question: "Write the first five terms of the geometric sequence with initial term 5 and multiplier x3.",
    answer: "5, 15, 45, 135, 405",
    visual: {
      kind: "numberLine",
      min: 0, max: 420, start: 5,
      points: [
        { value: 5, label: "5 — initial term" },
        { value: 15, label: "?", tone: "attention" },
        { value: 45, label: "?", tone: "attention" },
        { value: 135, label: "?", tone: "attention" },
        { value: 405, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 5, to: 15 }, { from: 15, to: 45 }, { from: 45, to: 135 }, { from: 135, to: 405 }],
      caption: "Start at 5 and multiply by the same number four times. The landings spread wider with every step — every landing is marked ?.",
    },
    hints: [
      "Start at 5; each step multiplies - by what?",
      "5 x 3 = 15; 15 x 3 = 45; keep the same multiplier.",
      "Multiply by 3 four times in total and write the five terms in order.",
    ],
    wrongFeedback:
      "Start at 5 and multiply by 3 four times: 5, 15, 45, 135, 405. Adding a constant amount instead would make it arithmetic, not geometric.",
  },
  {
    n: 3, type: "mc",
    question: "What is the constant change in the sequence 4, 8, 16, 32?",
    choices: ["Add 4 each time", "Multiply by 2 each time", "Add 8 each time", "Multiply by 4 each time"], answer: "Multiply by 2 each time",
    hints: [
      "First run the gap test - are the gaps the same?",
      "Gaps are 4, 8, 16 - not constant. Now run the multiplier test on 4 -> 8.",
      "The same multiplier works at every step - choose its description.",
    ],
    wrongFeedback:
      "Gaps 4, 8, 16 are not constant, so this cannot be arithmetic. The multiplier test passes: 4 x 2 = 8, 8 x 2 = 16, 16 x 2 = 32 - multiply by 2 each time.",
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
    wrongFeedback:
      "Layers double with each fold - the constant change is multiply by 2: after 3 folds there are 8 layers, so after 4 folds there are 8 x 2 = 16.",
  },
  {
    n: 5, type: "short",
    question: "Find the missing term: 4, 12, ___, 108, 324.",
    answer: "36",
    visual: {
      kind: "numberLine",
      min: 2, max: 326,
      points: [
        { value: 4, label: "4" },
        { value: 12, label: "12" },
        { value: 36, label: "?", tone: "attention" },
        { value: 108, label: "108" },
        { value: 324, label: "324" },
      ],
      jumps: [{ from: 4, to: 12 }, { from: 108, to: 324 }],
      caption: "The jumps at both ends use the same multiplier. The missing landing is one multiplied step past 12 — and one step before 108.",
    },
    hints: [
      "Multiplier first: how do you get from 4 to 12?",
      "12 / 4 = 3, and 324 / 108 = 3 confirms multiplier x3.",
      "Missing term = 12 x 3 - then check: your answer x 3 must give 108.",
    ],
    wrongFeedback:
      "Find the multiplier from a complete step: 12 / 4 = 3 (and 324 / 108 = 3 confirms it). Missing term: 12 x 3 = 36 - and the check agrees: 36 x 3 = 108.",
  },
  {
    n: 6, type: "short",
    question: "Continue the halving sequence: 96, 48, 24, ___, ___.",
    answer: "12; 6", accept: ["12, 6"],
    visual: {
      kind: "numberLine",
      min: 4, max: 98,
      points: [
        { value: 96, label: "96" },
        { value: 48, label: "48" },
        { value: 24, label: "24" },
        { value: 12, label: "?", tone: "attention" },
        { value: 6, label: "?", tone: "attention" },
      ],
      caption: "Halving is a constant multiplicative change: each landing is half the one before, so the landings crowd closer together. The next two landings are marked ?.",
    },
    hints: [
      "What is the constant multiplicative change here?",
      "Each term is half the one before: 24 / 2 for the first blank.",
      "Halve once for the first blank, then halve that result for the second.",
    ],
    wrongFeedback:
      "Halving IS the constant change here: 24 / 2 = 12, then halve again: 12 / 2 = 6. The two missing terms are 12 and 6.",
  },
  {
    n: 7, type: "short",
    question: "One person hears a rumour. That person tells 3 people. Each of those people tells 3 new people, and so on. The counts go 1, 3, 9, 27, ... How many NEW people hear the rumour in the next round?",
    answer: "81 people", accept: ["81"],
    visual: {
      kind: "numberLine",
      min: -1, max: 83,
      points: [
        { value: 1, label: "1" },
        { value: 3, label: "3" },
        { value: 9, label: "9" },
        { value: 27, label: "27" },
        { value: 81, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 1, to: 27, hops: 3 }],
      caption: "Each round multiplies the count by the same number. The next round's count is marked ?.",
    },
    hints: [
      "What is the multiplier in 1, 3, 9, 27?",
      "Each round multiplies the count by 3.",
      "Next count = 27 x 3 - compute it.",
    ],
    wrongFeedback:
      "The counts multiply by 3 each round (1, 3, 9, 27), so the next round is 27 x 3 = 81 new people.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"2, 4, 6, 8 is a geometric sequence, because the terms keep growing in the same way.\" Is Sara right? What type of sequence is it?",
    answer: "Arithmetic", accept: ["No - arithmetic", "It is arithmetic", "Arithmetic - gaps are +2"],
    visual: {
      kind: "numberLine",
      min: 0, max: 10,
      points: [
        { value: 2, label: "2" },
        { value: 4, label: "4" },
        { value: 6, label: "6" },
        { value: 8, label: "8" },
      ],
      jumps: [{ from: 2, to: 8, hops: 3 }],
      caption: "Run both tests on Sara's sequence. The hops are all the same ADD — that is the arithmetic test passing. For geometric, the MULTIPLIER must stay the same at every step.",
    },
    hints: [
      "Run both tests on Sara's sequence: gaps first, then multipliers.",
      "Gaps: all +2. Multipliers: 4 / 2 = 2, but the next step 4 -> 6 does not multiply by 2.",
      "Sara's error mixes up the two kinds of constant change - name which type this sequence truly is and why.",
    ],
    wrongFeedback:
      "Steady ADDING is arithmetic. Geometric needs a steady MULTIPLIER. Run both tests: check the gaps, then check the multipliers. (Watch out: a sequence that never changes, like 4, 4, 4, 4, passes both tests.)",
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
    wrongFeedback:
      "Run the multiplier test: 7 x 2 = 14, 14 x 2 = 28, 28 x 2 = 56 - the same multiplier at every step. The other choices all add or subtract steadily, which is arithmetic.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five terms of the geometric sequence with initial term 3 and multiplier x4.",
    answer: "3, 12, 48, 192, 768", accept: ["3; 12; 48; 192; 768", "3 12 48 192 768"],
    visual: {
      kind: "numberLine",
      min: 1, max: 770, start: 3,
      points: [
        { value: 3, label: "3 — initial term" },
        { value: 12, label: "?", tone: "attention" },
        { value: 48, label: "?", tone: "attention" },
        { value: 192, label: "?", tone: "attention" },
        { value: 768, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 3, to: 12 }, { from: 12, to: 48 }, { from: 48, to: 192 }, { from: 192, to: 768 }],
      caption: "Start at 3 and multiply by the same number four times. By the last step the landings are far apart — multiplying grows much faster than adding.",
    },
    hints: [
      "Start at 3; each step multiplies by the same number - which?",
      "3 x 4 = 12; 12 x 4 = 48; the multiplier never changes.",
      "Multiply by 4 four times in total (use your 3-digit x 1-digit multiplication for the last steps) and write the five terms.",
    ],
    wrongFeedback:
      "Start at 3 and multiply by 4 at EVERY step: 3, 12, 48, 192, 768. Multiplying once or twice and then adding is not a constant multiplicative change.",
  },
];
