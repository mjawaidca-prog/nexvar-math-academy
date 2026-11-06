// Lesson G5U12 L1 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L1)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U12L1_GOAL =
  "I can recognize an arithmetic sequence - one where the same amount is added or subtracted at every step - record it in a table of values with position and term, and find the next terms and missing terms by using the constant difference.";

export const G5U12L1_VOCAB = [
  { term: "Arithmetic sequence", def: "an ordered list of numbers where you add (or subtract) the SAME amount to get from each number to the next. 4, 7, 10, 13 is arithmetic; 3, 6, 12, 24 is not." },
  { term: "Position", def: "the place of a number in the sequence: 1st, 2nd, 3rd, ... Positions are counted 1, 2, 3, 4, ..." },
  { term: "Term", def: "the number sitting at a position. In 4, 7, 10, 13, the term at position 3 is 10." },
  { term: "Table of values", def: "a chart pairing each position with its term: position in the first column, term in the second." },
  { term: "Constant difference", def: "the amount added (or subtracted) at every step. For 4, 7, 10, 13 the constant difference is +3." },
];

export const G5U12L1_TEACHING = {
  workedExample:
    "Study the sequence 4, 7, 10, 13. Step 1: Measure the gaps: 7 - 4 = 3, 10 - 7 = 3, 13 - 10 = 3. Every gap is 3 - the constant difference is +3, so this IS an arithmetic sequence. Step 2: Pour it into a table of values. Position | Term: 1 | 4, 2 | 7, 3 | 10, 4 | 13. Position counts the place; term is the number in that place. Step 3: Extend: the next term is 13 + 3 = 16 (position 5); then 19 (position 6). Say it plainly: \"arithmetic\" is a promise - the gap NEVER changes. Check every gap before trusting a sequence; one broken gap breaks the promise.",
  selfExplanation: {
    prompt: "The sequence 5, 9, 13, 17 is arithmetic because...",
    choices: [
      "The numbers are all odd",
      "Every gap is +4, the same amount each step",
      "The gaps grow by the same amount each step",
    ],
    answer: "Every gap is +4, the same amount each step",
  },
  paired: "Sequence 6, 11, 16, 21: gaps are 11 - 6 = 5, 16 - 11 = 5, 21 - 16 = 5 -> constant difference +5; next term = 26",
  faded:
    "\"Sequence 9, 13, 17, 21: gaps are 4, 4, 4, so the next term is 21 + ___ = ___\" -> 4; 25",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "4" },
        { top: "2", bottom: "7" },
        { top: "3", bottom: "10" },
        { top: "4", bottom: "13" },
      ],
      caption:
        "The sequence poured into a table of values: position counts the place, term is the number in that place. The gaps between terms are 3, 3, 3 — the constant difference is +3.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "6" },
        { top: "2", bottom: "11" },
        { top: "3", bottom: "16" },
        { top: "4", bottom: "21" },
      ],
      caption:
        "Every gap is 5 — 11 − 6, 16 − 11, 21 − 16 — so the constant difference is +5, and the next term is 21 + 5 = 26.",
    } satisfies VisualSpec,
  },
};

export const G5U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The sequence 7, 12, 17, 22 follows an arithmetic pattern. What is the constant difference, and what is the next term?",
    answer: "Constant difference +5; next term 27", accept: ["+5; 27", "5; 27"],
    visual: {
      kind: "numberLine",
      min: 0, max: 30, step: 5,
      points: [
        { value: 7, label: "7" },
        { value: 12, label: "12" },
        { value: 17, label: "17" },
        { value: 22, label: "22" },
        { value: 27, label: "?", tone: "attention" },
      ],
      jumps: [
        { from: 7, to: 27, hops: 5 },
      ],
      caption: "Five equal jumps carry the sequence from 7 to the next term. Measure the jumps between the given terms first — the ? landing is one more jump of the same size.",
    },
    hints: [
      "What must you measure between neighbours before anything else?",
      "Gaps: 7 -> 12, 12 -> 17, 17 -> 22. All three must be the same number.",
      "The gap is the same each time; add it once more to 22.",
    ],
    wrongFeedback:
      "If the next term is 26 or 28, the gap was measured once and trusted - measure all three gaps (12 - 7, 17 - 12, 22 - 17); they must agree.",
  },
  {
    n: 2, type: "short",
    question: "A table of values shows - Position: 1, 2, 3, 4 - Term: 8, 12, 16, 20. What is the term at position 5?",
    answer: "24",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "8" },
        { top: "2", bottom: "12" },
        { top: "3", bottom: "16" },
        { top: "4", bottom: "20" },
        { top: "5", bottom: "?" },
      ],
      highlightCol: 4,
      caption: "Read the terms row by row: 8, 12, 16, 20. The terms grow by the same amount each row — extend that growth into the ? column at position 5.",
    },
    hints: [
      "Ignore positions for a moment: how do the TERMS grow, row to row?",
      "8 -> 12 -> 16 -> 20 grows by the same amount each row.",
      "Add that amount to 20.",
    ],
    wrongFeedback:
      "23 or 25 means the gap was mis-measured - the step from term to term is +4 (12 - 8 = 4, 16 - 12 = 4), so extend 20 by exactly 4.",
  },
  {
    n: 3, type: "mc",
    question: "Which list is an arithmetic sequence?",
    choices: ["2, 4, 8, 16", "6, 10, 14, 18", "1, 2, 4, 7", "3, 6, 5, 9"], answer: "6, 10, 14, 18",
    hints: [
      "What single test decides \"arithmetic\"? Apply it to the gaps of each list.",
      "Compute the three gaps in each option - only one option has three identical gaps.",
      "The option whose gaps read +4, +4, +4 is the answer.",
    ],
    wrongFeedback:
      "A doubles (gaps 2, 4, 8); C's gaps grow (1, 2, 3); D's gaps are 3, -1, 4. Only B's gaps are all equal (+4).",
  },
  {
    n: 4, type: "short",
    question: "Find the missing term: 14, 19, __, 29, 34.",
    answer: "24",
    visual: {
      kind: "numberLine",
      min: 10, max: 36, step: 2,
      points: [
        { value: 14, label: "14" },
        { value: 19, label: "19" },
        { value: 24, label: "?", tone: "attention" },
        { value: 29, label: "29" },
        { value: 34, label: "34" },
      ],
      jumps: [
        { from: 14, to: 34, hops: 4 },
      ],
      caption: "Four equal jumps join the five terms. The ? term sits one jump after 19 — and one jump before 29. Both neighbours must agree.",
    },
    hints: [
      "Find the gap from the known neighbours first (19 - 14).",
      "The gap is 5; the blank is 19 + 5.",
      "Compute it, then check from the right: 29 - your answer must also be 5.",
    ],
    wrongFeedback:
      "Any answer must satisfy BOTH neighbours: blank - 19 and 29 - blank must equal the same gap (5).",
  },
  {
    n: 5, type: "short",
    question: "Amara saves money in a jar. At the end of week 1 she has $15 in total. She adds exactly $5 each week, so her totals are - Week 1: $15, Week 2: $20, Week 3: $25. How much will she have at the end of week 5?",
    answer: "$35", accept: ["35", "$35 (week 4: $30, week 5: $35)"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Week", "Total ($)"],
      columns: [
        { top: "1", bottom: "15" },
        { top: "2", bottom: "20" },
        { top: "3", bottom: "25" },
        { top: "4", bottom: "?" },
        { top: "5", bottom: "?" },
      ],
      highlightCol: 4,
      caption: "Amara's jar totals as a table: each week adds exactly $5. Fill week 4 first, then week 5 — the ? at position 5 is two steps past the last given total.",
    },
    hints: [
      "The weekly totals form a sequence - what is added each step?",
      "Extend the table: week 4, then week 5, adding 5 each time.",
      "Week 4 = 25 + 5; week 5 = week 4 + 5.",
    ],
    wrongFeedback:
      "$25 is week 3's total, given in the problem; the question asks two weeks further on.",
  },
  {
    n: 6, type: "short",
    question: "A sequence starts 50, 44, 38, 32. What are the next two terms?",
    answer: "26, 20",
    visual: {
      kind: "numberLine",
      min: 15, max: 55, step: 5,
      points: [
        { value: 50, label: "50" },
        { value: 44, label: "44" },
        { value: 38, label: "38" },
        { value: 32, label: "32" },
        { value: 26, label: "?", tone: "attention" },
        { value: 20, label: "?", tone: "attention" },
      ],
      jumps: [
        { from: 50, to: 20, hops: 5 },
      ],
      caption: "This sequence shrinks: five equal jumps run downhill from 50. Measure the first drop, then apply the same drop twice more to land on the two ? terms.",
    },
    hints: [
      "Measure the first gap: 44 - 50 is negative - how much is subtracted each step?",
      "Each step subtracts 6. Apply it twice.",
      "32 - 6, then subtract 6 again.",
    ],
    wrongFeedback:
      "The sequence SHRINKS - if your answers grew, the sign of the gap was flipped.",
  },
  {
    n: 7, type: "short",
    question: "A table of values shows - Position: 1, 2, 3, 4, 5 - Term: 7, 10, 13, 16, 19. (a) What amount is added at each step? (b) What is the term at position 6?",
    answer: "(a) +3 (b) 22", accept: ["(a) +3. (b) 22.", "3; 22"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "7" },
        { top: "2", bottom: "10" },
        { top: "3", bottom: "13" },
        { top: "4", bottom: "16" },
        { top: "5", bottom: "19" },
      ],
      highlightCol: 4,
      caption: "The full given table. Part (a) is the jump from each term to the next — the same in every column gap. Part (b) extends one more column past position 5.",
    },
    hints: [
      "Part (a) asks for the gap between neighbouring terms; measure any two.",
      "The gap is the same everywhere: that's (a).",
      "For (b), add that gap to the last given term, 19.",
    ],
    wrongFeedback:
      "For (b), extending by the position number or by 5 breaks the pattern - extend by the constant difference from (a).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben looks at the list 3, 6, 12, 24 and says: \"This is an arithmetic sequence, because the numbers keep growing.\" Explain Ben's mistake and state the correct verdict.",
    answer: "Not an arithmetic sequence - the gaps are 3, 6, 12", accept: ["Ben is wrong. Arithmetic requires the SAME amount added each step. The gaps here are 6 - 3 = 3, 12 - 6 = 6, 24 - 12 = 12 - the gaps themselves grow (each number is DOUBLE the one before). Growing is not enough; the gaps must be constant. This is NOT an arithmetic sequence.", "Not arithmetic", "No - the gaps are 3, 6, 12", "Not arithmetic - the terms double", "Geometric - each term is double the one before"],
    visual: {
      kind: "numberLine",
      min: 0, max: 27, step: 3,
      points: [
        { value: 3, label: "3" },
        { value: 6, label: "6" },
        { value: 12, label: "12" },
        { value: 24, label: "24" },
      ],
      jumps: [
        { from: 3, to: 6 },
        { from: 6, to: 12 },
        { from: 12, to: 24 },
      ],
      caption: "Ben's list drawn at true spacing: look at the three jumps, not at the growth. The jumps themselves grow — 3, then 6, then 12 — and arithmetic demands one constant jump.",
    },
    hints: [
      "What does \"arithmetic\" demand of the gaps? Measure all three gaps in Ben's list.",
      "The gaps are 3, 6, 12 - compare them. Equal or not?",
      "State the verdict and name what the gaps do instead (they double).",
    ],
    wrongFeedback:
      "\"The numbers grow steadily\" repeats Ben's mistake - judge by the GAPS, not by growth.",
  },
  {
    n: 9, type: "mc",
    question: "In the sequence 28, 25, 22, 19, each step:",
    choices: ["Adds 3", "Subtracts 3", "Subtracts 25", "Adds 25"], answer: "Subtracts 3",
    hints: [
      "Compare the first two terms: does the sequence rise or fall, and by how much?",
      "25 - 28 = -3, and the same drop repeats (22, 19).",
      "Choose the option that says \"subtracts\" with the gap's size.",
    ],
    wrongFeedback:
      "C and D use the numbers themselves rather than the change between them; A has the right size but the wrong direction - the terms fall.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A table of values shows - Position: 1, 2, 3, 4 - Term: 8, 13, 18, 23. Find the term at position 7. Show the extension steps.",
    answer: "38", accept: ["38. (Constant difference +5: position 5 -> 28, position 6 -> 33, position 7 -> 38.)"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [
        { top: "1", bottom: "8" },
        { top: "2", bottom: "13" },
        { top: "3", bottom: "18" },
        { top: "4", bottom: "23" },
        { top: "7", bottom: "?" },
      ],
      highlightCol: 4,
      caption: "The given rows fix the constant difference. Position 7 is three full steps past position 4 — extend one position at a time, writing each term, until the ? column.",
    },
    hints: [
      "First extract the constant difference from the given rows.",
      "Extend one position at a time: 5, 6, 7 - writing each term so no step is skipped.",
      "After position 6's term, add the difference one last time.",
    ],
    wrongFeedback:
      "33 is position 6 - the extension must run three full steps past position 4, one per position.",
  },
];
