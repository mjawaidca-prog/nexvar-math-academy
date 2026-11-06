// Lesson G4U10 L4 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U10L4_GOAL =
  "I can turn a picture pattern into a number sequence, build my own sequences from an initial term and a constant change, and explain - with the two tests - whether a sequence is arithmetic, geometric, or neither.";

export const G4U10L4_VOCAB = [
  { term: "Pictorial sequence", def: "a pattern shown as a series of figures; each figure has a count, and the counts form a number sequence." },
  { term: "Classify", def: "to sort a sequence into its type by testing it: arithmetic, geometric, or neither." },
  { term: "Explain the pattern", def: "to state, in words: the initial term, the kind of change, and the constant change itself. An answer without the explanation is only half the skill in this lesson." },
];

export const G4U10L4_TEACHING = {
  workedExample:
    "A pattern of dot figures: Figure 1 has 3 dots. Figure 2 has 6 dots. Figure 3 has 9 dots. Figure 4 has 12 dots. Step 1: Count each figure and list the counts in order: 3, 6, 9, 12. Step 2: Test the list: gaps are +3, +3, +3 - constant. It is arithmetic. Step 3: Describe it fully: initial term 3, constant change +3. Figure 5 would have 15 dots. Say it plainly: every picture pattern hides a number sequence. Count, list, test, describe - in that order.",
  selfExplanation: {
    prompt: "The first job with a picture pattern is...",
    choices: [
      "To count each figure and write the counts as a number sequence",
      "To guess the rule from the first figure",
    ],
    answer: "To count each figure and write the counts as a number sequence",
  },
  paired: "Figures made of sticks: Figure 1 uses 4 sticks, Figure 2 uses 7 sticks, Figure 3 uses 10 sticks, Figure 4 uses 13 sticks. Write the sequence and describe it. -> 4, 7, 10, 13 - arithmetic, initial term 4, constant change +3",
  faded:
    "\"Figures have 5, 9, 13, 17 dots. Gaps: ___, ___, ___ - all the same, so it is arithmetic with constant change ___\" -> +4; +4; +4; +4",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 3 }] },
        { dots: [{ tone: "a", count: 6 }] },
        { dots: [{ tone: "a", count: 9 }] },
        { dots: [{ tone: "a", count: 12 }] },
      ],
      caption: "Count each figure and list the counts in order: 3, 6, 9, 12. The gaps are +3, +3, +3 — arithmetic, initial term 3, constant change +3. Figure 5 would have 15 dots.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 2, max: 15, start: 4,
      points: [
        { value: 4, label: "4" },
        { value: 7, label: "7" },
        { value: 10, label: "10" },
        { value: 13, label: "13" },
      ],
      jumps: [
        { from: 4, to: 7, label: "+3" },
        { from: 7, to: 10, label: "+3" },
        { from: 10, to: 13, label: "+3" },
      ],
      caption: "The stick figures count 4, 7, 10, 13 — arithmetic, initial term 4, constant change +3.",
    } satisfies VisualSpec,
  },
};

export const G4U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot pattern: Figure 1 has 4 dots, Figure 2 has 9 dots, Figure 3 has 14 dots, Figure 4 has 19 dots. Write the number sequence and state its constant change.",
    answer: "4, 9, 14, 19; constant change +5 (arithmetic)", accept: ["4, 9, 14, 19; +5"],
    hints: [
      "The counts, in order, ARE the sequence. Then what gets tested?",
      "Subtract neighbours: 9 - 4, 14 - 9, 19 - 14.",
      "All three gaps agree - report the list and that repeated gap.",
    ],
    wrongFeedback:
      "List the counts in order, then test the gaps: 9 - 4, 14 - 9, 19 - 14 are all +5 - constant. The sequence is 4, 9, 14, 19 with constant change +5.",
  },
  {
    n: 2, type: "short",
    question: "Classify the sequence 2, 8, 14, 20: arithmetic, geometric, or neither? Give the evidence.",
    answer: "Arithmetic - the gaps are +6, +6, +6 (constant)", accept: ["Arithmetic", "Arithmetic, constant change +6"],
    hints: [
      "Run the gap test first.",
      "Gaps: 8 - 2, 14 - 8, 20 - 14 - all the same number.",
      "A passed gap test settles it - name the type and quote the constant change.",
    ],
    wrongFeedback:
      "Run the gap test: 8 - 2 = 6, 14 - 8 = 6, 20 - 14 = 6 - all the same. A passed gap test means arithmetic; quote the constant change (+6) as the evidence.",
  },
  {
    n: 3, type: "mc",
    question: "Which sequence is NEITHER arithmetic nor geometric?",
    choices: ["4, 9, 14, 19", "3, 6, 12, 24", "1, 4, 10, 19", "50, 45, 40, 35"], answer: "1, 4, 10, 19",
    hints: [
      "Test each: A adds 5; B multiplies by 2; D subtracts 5.",
      "In the remaining choice, check the gaps: +3, +6, +9 - and the multipliers don't settle either.",
      "The choice failing BOTH tests is the answer.",
    ],
    wrongFeedback:
      "Test both ways: 1, 4, 10, 19 has gaps +3, +6, +9 (not constant) and no constant multiplier either - it fails BOTH tests, so it is neither arithmetic nor geometric.",
  },
  {
    n: 4, type: "short",
    question: "A staircase pattern is built from blocks. Step 1 uses 2 blocks, step 2 uses 4 blocks, step 3 uses 6 blocks, and the pattern continues the same way. How many blocks does step 5 use?",
    answer: "10 blocks", accept: ["10"],
    visual: {
      kind: "numberLine",
      min: 0, max: 12,
      points: [
        { value: 2, label: "Step 1 — 2 blocks" },
        { value: 4, label: "Step 2 — 4" },
        { value: 6, label: "Step 3 — 6" },
        { value: 8, label: "?", tone: "attention" },
        { value: 10, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 2, to: 6, hops: 2 }],
      caption: "List the staircase counts as a sequence and find its constant change. Build Step 4's landing, then Step 5's — Step 5 is marked ? at the end.",
    },
    hints: [
      "List the counts as a sequence and find the constant change.",
      "Gaps are +2 each: arithmetic. Build terms 4 and 5.",
      "Term 4 = 6 + 2; term 5 = term 4 + 2 - step 5's count answers the question.",
    ],
    wrongFeedback:
      "The counts 2, 4, 6 grow by a constant +2 each step: term 4 = 8 blocks and term 5 = 10 blocks.",
  },
  {
    n: 5, type: "short",
    question: "Create the sequence: initial term 20, constant change: subtract 5 each time. Write the first five terms.",
    answer: "20, 15, 10, 5, 0",
    visual: {
      kind: "numberLine",
      min: -2, max: 22, start: 20,
      points: [
        { value: 20, label: "20 — initial term" },
        { value: 15, label: "?", tone: "attention" },
        { value: 10, label: "?", tone: "attention" },
        { value: 5, label: "?", tone: "attention" },
        { value: 0, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 20, to: 0, hops: 4 }],
      caption: "Start at 20 and make four equal jumps DOWN, applying the constant change every time. Every landing after the start is marked ?.",
    },
    hints: [
      "Start at 20; apply the change four times.",
      "20 - 5 = 15; 15 - 5 = 10; the change never varies.",
      "Subtract 5 four times in total and write the five terms in order.",
    ],
    wrongFeedback:
      "Start at 20 and subtract 5 four times, keeping the change constant at every step: 20, 15, 10, 5, 0.",
  },
  {
    n: 6, type: "short",
    question: "Create the geometric sequence: initial term 6, multiplier x2. Write the first five terms.",
    answer: "6, 12, 24, 48, 96",
    visual: {
      kind: "numberLine",
      min: 4, max: 98, start: 6,
      points: [
        { value: 6, label: "6 — initial term" },
        { value: 12, label: "?", tone: "attention" },
        { value: 24, label: "?", tone: "attention" },
        { value: 48, label: "?", tone: "attention" },
        { value: 96, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 6, to: 12 }, { from: 12, to: 24 }, { from: 24, to: 48 }, { from: 48, to: 96 }],
      caption: "Start at 6 and multiply by the same number four times — doubling. Every landing after the start is marked ?.",
    },
    hints: [
      "Start at 6; each step multiplies - by what?",
      "6 x 2 = 12; 12 x 2 = 24; keep doubling.",
      "Multiply by 2 four times in total and write the five terms in order.",
    ],
    wrongFeedback:
      "Start at 6 and double four times: 6, 12, 24, 48, 96. Multiplying by the SAME 2 at every step is what makes it geometric.",
  },
  {
    n: 7, type: "short",
    question: "A bean plant's height is measured each week: week 1: 10 cm, week 2: 13 cm, week 3: 16 cm, week 4: 19 cm. Describe the pattern and give the height in week 5.",
    answer: "Arithmetic, constant change +3 cm each week; week 5: 22 cm", accept: ["22 cm", "Arithmetic; week 5 is 22 cm"],
    visual: {
      kind: "numberLine",
      min: 8, max: 24,
      points: [
        { value: 10, label: "Week 1 — 10 cm" },
        { value: 13, label: "Week 2 — 13 cm" },
        { value: 16, label: "Week 3 — 16 cm" },
        { value: 19, label: "Week 4 — 19 cm" },
        { value: 22, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 10, to: 19, hops: 3 }],
      caption: "Subtract neighbouring heights: the gap repeats, so this story is an arithmetic pattern. Week 5's height is one more equal jump — marked ?.",
    },
    hints: [
      "Subtract neighbouring heights - what repeats?",
      "Every gap is +3 cm: an arithmetic pattern in a story costume.",
      "Week 5 = week 4's height + the constant change - compute it.",
    ],
    wrongFeedback:
      "Every weekly gap is +3 cm - an arithmetic pattern in a story costume: week 5 = 19 + 3 = 22 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay writes the first five terms of an arithmetic sequence with initial term 5 and constant change +5. He writes: 5, 10, 15, 25. Find Jay's mistake and write the correct first five terms.",
    answer: "5, 10, 15, 20, 25",
    accept: ["Jay's gaps are +5, +5, then +10 - the last gap breaks the constant change, so his list is not the +5 arithmetic sequence. Corrected: 5, 10, 15, 20, 25 (the fourth term must be 15 + 5 = 20).", "5; 10; 15; 20; 25", "5 10 15 20 25"],
    visual: {
      kind: "numberLine",
      min: 3, max: 27,
      points: [
        { value: 5, label: "5" },
        { value: 10, label: "10" },
        { value: 15, label: "15" },
        { value: 20, label: "?", tone: "attention" },
        { value: 25, label: "25 — the 5th term" },
      ],
      jumps: [{ from: 5, to: 15, hops: 2 }],
      caption: "Check EVERY gap in Jay's list: the jump from 15 to 25 is twice what it should be. The landing that keeps the +5 promise is marked ? — 25 belongs one term later, as the 5th term.",
    },
    hints: [
      "Do not trust the claim - check EVERY gap in Jay's list.",
      "The first two gaps pass; the third gap is double what it should be.",
      "Rebuild the fourth term from 15 using the true change, and the fifth from that.",
    ],
    wrongFeedback:
      "The constant change is a promise you keep at every step. If one step adds a different amount, you have built a different (probably \"neither\") sequence - rebuild it keeping the promise.",
  },
  {
    n: 9, type: "mc",
    question: "A picture pattern has figures with 5, 9, 13, 17 dots. The sequence is:",
    choices: ["Arithmetic, constant change +4", "Geometric, multiplier x4", "Arithmetic, constant change +5", "Geometric, multiplier x2"], answer: "Arithmetic, constant change +4",
    hints: [
      "Run the gap test on the counts.",
      "Gaps: 4, 4, 4 - constant, and it is an adding change, not multiplying.",
      "Match the type and the exact change value to a choice.",
    ],
    wrongFeedback:
      "Run the gap test on the counts: 9 - 5 = 4, 13 - 9 = 4, 17 - 13 = 4 - a constant +4. A constant ADDING change is arithmetic, not geometric.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Mia creates a sequence: initial term 80, constant change: divide by 2 (halve) each time. Write her first five terms, and state whether the sequence is arithmetic or geometric, with the reason.",
    answer: "80, 40, 20, 10, 5 - geometric",
    accept: ["80, 40, 20, 10, 5. It is GEOMETRIC: the constant change is multiplicative - each term is the term before divided by the same number (2). It is not arithmetic because the gaps (40, 20, 10, 5, shrinking) are not constant.", "80, 40, 20, 10, 5; geometric - halving is a constant multiplicative change", "80; 40; 20; 10; 5 - geometric", "80, 40, 20, 10, 5 - it is geometric"],
    visual: {
      kind: "numberLine",
      min: 3, max: 82, start: 80,
      points: [
        { value: 80, label: "80 — initial term" },
        { value: 40, label: "?", tone: "attention" },
        { value: 20, label: "?", tone: "attention" },
        { value: 10, label: "?", tone: "attention" },
        { value: 5, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 80, to: 40 }, { from: 40, to: 20 }, { from: 20, to: 10 }, { from: 10, to: 5 }],
      caption: "Mia halves 80 four times. Halving is a constant MULTIPLICATIVE change — the gaps shrink (−40, −20, …), so the gap test fails while the multiplier test passes. That decides the type.",
    },
    hints: [
      "Build first: halve 80, then halve again, four times in total.",
      "Then run both tests on your own list: gaps? multipliers?",
      "One test passes at every step - name that type and quote the passing evidence.",
    ],
    wrongFeedback:
      "Build by halving: 80, 40, 20, 10, 5. It is geometric because the MULTIPLIER (divide by 2) is constant - the shrinking gaps (40, 20, 10, 5) prove it is not arithmetic.",
  },
];
