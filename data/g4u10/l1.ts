// Lesson G4U10 L1 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U10L1_GOAL =
  "I can describe an arithmetic sequence with two facts - its initial term and its constant change - and I can build or continue its first five terms by adding or subtracting the same change every step.";

export const G4U10L1_VOCAB = [
  { term: "Sequence", def: "an ordered list of numbers that follows a pattern; the order matters." },
  { term: "Term", def: "one number in a sequence. The first number is the first term, the next is the second term, and so on." },
  { term: "Initial term", def: "the very first term: where the sequence starts." },
  { term: "Constant change", def: "the same amount added (or subtracted) to get from each term to the next, every single step. \"Constant\" means it never changes." },
];

export const G4U10L1_TEACHING = {
  workedExample:
    "Read the sequence: 3, 7, 11, 15, 19. Step 1: The initial term is the first number: 3. Step 2: Check the gaps between neighbours: 7 - 3 = 4; 11 - 7 = 4; 15 - 11 = 4; 19 - 15 = 4. Every gap is 4. Step 3: So the constant change is +4 (add 4 each time). A sequence whose constant change is adding or subtracting is called an arithmetic sequence. Say it plainly: two facts describe the whole sequence - where it starts, and the constant change. And you must check EVERY gap: one different gap breaks the pattern.",
  selfExplanation: {
    prompt: "Why check every gap instead of just the first one?",
    choices: [
      "Only if the change is the SAME at every step - one later gap could differ",
      "Checking more gaps is just extra practice",
    ],
    answer: "Only if the change is the SAME at every step - one later gap could differ",
  },
  paired: "For the sequence 12, 15, 18, 21, 24, state the initial term and the constant change. -> Initial term 12; constant change +3 (gaps: 3, 3, 3, 3)",
  faded:
    "\"Sequence: 30, 26, 22, 18. Initial term: ___. Gaps: 26 - 30 - the terms go DOWN by ___ each time, so the constant change is subtract ___\" -> 30; 4; 4",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 1, max: 21, start: 3,
      points: [
        { value: 3, label: "3 — initial term" },
        { value: 7, label: "7" },
        { value: 11, label: "11" },
        { value: 15, label: "15" },
        { value: 19, label: "19" },
      ],
      jumps: [
        { from: 3, to: 7, label: "+4" },
        { from: 7, to: 11, label: "+4" },
        { from: 11, to: 15, label: "+4" },
        { from: 15, to: 19, label: "+4" },
      ],
      caption: "Two facts describe the whole sequence: it starts at 3, and every gap is +4. Check EVERY gap — one different gap would break the pattern.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 10, max: 26, start: 12,
      points: [
        { value: 12, label: "12 — initial term" },
        { value: 15, label: "15" },
        { value: 18, label: "18" },
        { value: 21, label: "21" },
        { value: 24, label: "24" },
      ],
      jumps: [
        { from: 12, to: 15, label: "+3" },
        { from: 15, to: 18, label: "+3" },
        { from: 18, to: 21, label: "+3" },
        { from: 21, to: 24, label: "+3" },
      ],
      caption: "Initial term 12, constant change +3: the gaps are 3, 3, 3, 3.",
    } satisfies VisualSpec,
  },
};

export const G4U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the sequence 5, 9, 13, 17, ___?",
    answer: "21",
    visual: {
      kind: "numberLine",
      min: 3, max: 23,
      points: [
        { value: 5, label: "5" },
        { value: 9, label: "9" },
        { value: 13, label: "13" },
        { value: 17, label: "17" },
        { value: 21, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 5, to: 17, hops: 3 }],
      caption: "Find the constant change from the gaps — check more than one — then make one more jump of the same size. The next landing is marked ?.",
    },
    hints: [
      "What is the constant change? Check more than one gap.",
      "Gaps: 9 - 5 = 4, 13 - 9 = 4 - the change is +4.",
      "Add the change to the last given term: 17 + 4 - finish it.",
    ],
    wrongFeedback:
      "Find the gaps first: 9 - 5 = 4 and 13 - 9 = 4, so the change is +4 at every step. Next term: 17 + 4 = 21.",
  },
  {
    n: 2, type: "short",
    question: "Write the first five terms of the sequence with initial term 2 and constant change +6.",
    answer: "2, 8, 14, 20, 26",
    visual: {
      kind: "numberLine",
      min: 0, max: 28, start: 2,
      points: [
        { value: 2, label: "2 — initial term" },
        { value: 8, label: "?", tone: "attention" },
        { value: 14, label: "?", tone: "attention" },
        { value: 20, label: "?", tone: "attention" },
        { value: 26, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 2, to: 26, hops: 4 }],
      caption: "Start at the initial term, 2. Four equal jumps of the constant change make the other four terms — every landing is marked ?.",
    },
    hints: [
      "Start at the initial term; then how many additions make five terms?",
      "Each new term = the term before + 6: 2 -> 8 -> 14 -> ...",
      "Keep adding 6 until you have written five terms in total.",
    ],
    wrongFeedback:
      "Start at 2 and add 6 four times: 2, 8, 14, 20, 26. Five terms means the start plus four additions - do not stop early or add once too often.",
  },
  {
    n: 3, type: "mc",
    question: "What is the constant change in the sequence 30, 26, 22, 18?",
    choices: ["Add 4 each time", "Subtract 4 each time", "Add 6 each time", "Subtract 6 each time"], answer: "Subtract 4 each time",
    hints: [
      "Are the terms going up or down? By how much?",
      "30 to 26 is a drop of 4; check the next gap too.",
      "The terms decrease by the same amount each step - choose the matching description.",
    ],
    wrongFeedback:
      "The terms go DOWN: 30 to 26 is -4, and every later gap is -4 as well. The constant change is subtract 4 each time.",
  },
  {
    n: 4, type: "short",
    question: "Maya's savings jar follows a pattern. The total in the jar grows by $3 each week: week 1: $5, week 2: $8, week 3: $11. What will the total be in week 4 and week 5?",
    answer: "Week 4: $14; week 5: $17", accept: ["$14; $17", "14; 17"],
    hints: [
      "What are the initial term and constant change in this story?",
      "Start 5, change +3 - build term by term.",
      "Week 4 = week 3's total + 3; week 5 = week 4's total + 3.",
    ],
    wrongFeedback:
      "The jar's pattern is start $5, change +3 each week: week 4 = 11 + 3 = $14, and week 5 = 14 + 3 = $17.",
  },
  {
    n: 5, type: "short",
    question: "Find the missing term: 4, 11, ___, 25, 32.",
    answer: "18",
    visual: {
      kind: "numberLine",
      min: 2, max: 34,
      points: [
        { value: 4, label: "4" },
        { value: 11, label: "11" },
        { value: 18, label: "?", tone: "attention" },
        { value: 25, label: "25" },
        { value: 32, label: "32" },
      ],
      jumps: [{ from: 4, to: 11 }, { from: 25, to: 32 }],
      caption: "The complete gaps at both ends agree on the constant change. The missing landing sits between 11 and 25 — and it must be one jump from each.",
    },
    hints: [
      "Find the constant change from the complete gaps first.",
      "11 - 4 = 7 and 32 - 25 = 7, so the change is +7.",
      "The missing term = 11 + 7 - and check it: your answer + 7 must give 25.",
    ],
    wrongFeedback:
      "The complete gaps give the change: 11 - 4 = 7 (and 32 - 25 = 7). The missing term is 11 + 7 = 18 - and the check agrees: 18 + 7 = 25.",
  },
  {
    n: 6, type: "short",
    question: "Describe the sequence 14, 19, 24, 29, 34 by giving its initial term and its constant change.",
    answer: "Initial term 14; constant change +5", accept: ["Initial term 14, constant change +5"],
    hints: [
      "Which term comes first in the list?",
      "Subtract neighbours: 19 - 14, 24 - 19 - are they all the same?",
      "Report the start value and the repeated gap, with its + sign.",
    ],
    wrongFeedback:
      "Read the two facts off the list: it starts at 14, and every gap (19 - 14, 24 - 19, 29 - 24, 34 - 29) is +5. Initial term 14; constant change +5.",
  },
  {
    n: 7, type: "short",
    question: "Tables are pushed together in a row. 1 table seats 5 people, 2 tables seat 8 people, 3 tables seat 11 people. The pattern continues the same way. How many people can sit at 5 tables?",
    answer: "17 people", accept: ["17"],
    visual: {
      kind: "numberLine",
      min: 3, max: 19,
      points: [
        { value: 5, label: "1 table — 5 people" },
        { value: 8, label: "2 tables — 8" },
        { value: 11, label: "3 tables — 11" },
        { value: 14, label: "?", tone: "attention" },
        { value: 17, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 5, to: 11, hops: 2 }],
      caption: "Each added table adds the same number of seats. Build the 4th landing, then the 5th — the 5th landing answers the question.",
    },
    hints: [
      "Turn the story into a number sequence: 5, 8, 11, ... What is the constant change?",
      "Each added table adds 3 seats: change +3. Build terms 4 and 5.",
      "Term 4 = 11 + 3; term 5 = term 4 + 3 - the fifth term answers the question.",
    ],
    wrongFeedback:
      "Build the sequence term by term: 5, 8, 11, then term 4 = 14 and term 5 = 17. Five tables seat 17 people.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben writes the first five terms for initial term 3 and constant change +5. He writes: 3, 8, 13, 18, 24. Find Ben's mistake and write the correct first five terms.",
    answer: "3, 8, 13, 18, 23",
    accept: ["Ben's first four steps are right (+5 each: 3, 8, 13, 18), but his last step added 6 instead of 5 (18 + 6 = 24). The constant change must be the same at EVERY step. Correct: 3, 8, 13, 18, 23.", "3; 8; 13; 18; 23", "3 8 13 18 23"],
    visual: {
      kind: "numberLine",
      min: 1, max: 26,
      points: [
        { value: 3, label: "3" },
        { value: 8, label: "8" },
        { value: 13, label: "13" },
        { value: 18, label: "18" },
        { value: 23, label: "?", tone: "attention" },
        { value: 24, label: "24 — Ben's 5th term", tone: "b", labelSide: "below" },
      ],
      jumps: [{ from: 3, to: 18, hops: 3 }],
      caption: "Ben's first three jumps are equal. Check his last jump against them: the true 5th landing, one equal jump past 18, is marked ? — Ben's 24 sits one too far.",
    },
    hints: [
      "Check Ben's gaps one by one - do not trust the list.",
      "Gaps: 5, 5, 5, then a different one at the end.",
      "Rebuild the last term from 18 using the true change - the fifth term is 18 + 5.",
    ],
    wrongFeedback:
      "A constant change must be constant - the same at EVERY step. Check all the gaps: one different gap means the pattern is not arithmetic.",
  },
  {
    n: 9, type: "mc",
    question: "Which sequence is arithmetic with constant change +5?",
    choices: ["1, 6, 11, 16", "5, 10, 20, 40", "2, 5, 9, 14", "10, 15, 20, 26"], answer: "1, 6, 11, 16",
    hints: [
      "Test the gaps in each choice - all four gaps must be +5.",
      "B doubles (that's L2's pattern); C's gaps grow (3, 4, 5); D breaks at the last gap (+6).",
      "Only one choice has +5 at every single step - find it.",
    ],
    wrongFeedback:
      "Test every gap in each choice: only 1, 6, 11, 16 adds 5 at EVERY step. Doubling is multiplying (not +5), growing gaps are not constant, and one +6 gap breaks its pattern.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five terms of the sequence with initial term 50 and constant change: subtract 6 each time.",
    answer: "50, 44, 38, 32, 26", accept: ["50; 44; 38; 32; 26", "50 44 38 32 26"],
    visual: {
      kind: "numberLine",
      min: 24, max: 52, start: 50,
      points: [
        { value: 50, label: "50 — initial term" },
        { value: 44, label: "?", tone: "attention" },
        { value: 38, label: "?", tone: "attention" },
        { value: 32, label: "?", tone: "attention" },
        { value: 26, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 50, to: 26, hops: 4 }],
      caption: "Start at 50 and make four equal jumps DOWN — subtracting the constant change every time. Every landing after the start is marked ?.",
    },
    hints: [
      "Start at 50; each step does what?",
      "50 - 6 = 44; 44 - 6 = 38; keep going the same way.",
      "Subtract 6 four times in total and write the five terms in order.",
    ],
    wrongFeedback:
      "Subtract the SAME 6 at every step: 50, 44, 38, 32, 26. If any gap of yours is not -6, the change stopped being constant at that step.",
  },
];
