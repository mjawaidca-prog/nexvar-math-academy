// Lesson G4U10 L4 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";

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
};

export const G4U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot pattern: Figure 1 has 3 dots, Figure 2 has 6 dots, Figure 3 has 9 dots, Figure 4 has 12 dots. Write the number sequence and state its constant change.",
    answer: "3, 6, 9, 12; constant change +3 (arithmetic)", accept: ["3, 6, 9, 12; +3"],
    hints: [
      "The counts, in order, ARE the sequence. Then what gets tested?",
      "Subtract neighbours: 6 - 3, 9 - 6, 12 - 9.",
      "All three gaps agree - report the list and that repeated gap.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "A staircase pattern is built from blocks. Step 1 uses 2 blocks, step 2 uses 4 blocks, step 3 uses 6 blocks, and the pattern continues the same way. How many blocks does step 5 use?",
    answer: "10 blocks", accept: ["10"],
    hints: [
      "List the counts as a sequence and find the constant change.",
      "Gaps are +2 each: arithmetic. Build terms 4 and 5.",
      "Term 4 = 6 + 2; term 5 = term 4 + 2 - step 5's count answers the question.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Create the sequence: initial term 20, constant change: subtract 5 each time. Write the first five terms.",
    answer: "20, 15, 10, 5, 0",
    hints: [
      "Start at 20; apply the change four times.",
      "20 - 5 = 15; 15 - 5 = 10; the change never varies.",
      "Subtract 5 four times in total and write the five terms in order.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Create the geometric sequence: initial term 6, multiplier x2. Write the first five terms.",
    answer: "6, 12, 24, 48, 96",
    hints: [
      "Start at 6; each step multiplies - by what?",
      "6 x 2 = 12; 12 x 2 = 24; keep doubling.",
      "Multiply by 2 four times in total and write the five terms in order.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A bean plant's height is measured each week: week 1: 10 cm, week 2: 13 cm, week 3: 16 cm, week 4: 19 cm. Describe the pattern and give the height in week 5.",
    answer: "Arithmetic, constant change +3 cm each week; week 5: 22 cm", accept: ["22 cm", "Arithmetic; week 5 is 22 cm"],
    hints: [
      "Subtract neighbouring heights - what repeats?",
      "Every gap is +3 cm: an arithmetic pattern in a story costume.",
      "Week 5 = week 4's height + the constant change - compute it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"5, 10, 15, 25 is an arithmetic sequence with constant change +5.\" Find Jay's mistake and write the corrected sequence (keep the initial term and the +5 change).",
    answer: "5, 10, 15, 20, 25",
    accept: ["Jay's gaps are +5, +5, then +10 - the last gap breaks the constant change, so his list is not the +5 arithmetic sequence. Corrected: 5, 10, 15, 20, 25 (the fourth term must be 15 + 5 = 20)."],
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
    question: "A picture pattern has figures with 4, 7, 10, 13 dots. The sequence is:",
    choices: ["Arithmetic, constant change +3", "Geometric, multiplier x3", "Arithmetic, constant change +4", "Geometric, multiplier x2"], answer: "Arithmetic, constant change +3",
    hints: [
      "Run the gap test on the counts.",
      "Gaps: 3, 3, 3 - constant, and it is an adding change, not multiplying.",
      "Match the type and the exact change value to a choice.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Mia creates a sequence: initial term 80, constant change: divide by 2 (halve) each time. Write her first five terms, and state whether the sequence is arithmetic or geometric, with the reason.",
    answer: "80, 40, 20, 10, 5 - geometric",
    accept: ["80, 40, 20, 10, 5. It is GEOMETRIC: the constant change is multiplicative - each term is the term before divided by the same number (2). It is not arithmetic because the gaps (-40, -20, -10, -5) are not constant.", "80, 40, 20, 10, 5; geometric - halving is a constant multiplicative change"],
    hints: [
      "Build first: halve 80, then halve again, four times in total.",
      "Then run both tests on your own list: gaps? multipliers?",
      "One test passes at every step - name that type and quote the passing evidence.",
    ],
  },
];
