// Lesson G5U12 L1 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L1)
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Every gap is +4, the same amount each step",
  },
  paired: "Sequence 6, 11, 16, 21: gaps are 11 - 6 = 5, 16 - 11 = 5, 21 - 16 = 5 -> constant difference +5; next term = 26",
  faded:
    "\"Sequence 9, 13, 17, 21: gaps are 4, 4, 4, so the next term is 21 + ___ = ___\" -> 4; 25",
};

export const G5U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The sequence 6, 11, 16, 21 follows an arithmetic pattern. What is the constant difference, and what is the next term?",
    answer: "Constant difference +5; next term 26", accept: ["+5; 26", "5; 26"],
    hints: [
      "What must you measure between neighbours before anything else?",
      "Gaps: 6 -> 11, 11 -> 16, 16 -> 21. All three must be the same number.",
      "The gap is the same each time; add it once more to 21.",
    ],
    wrongFeedback:
      "If the next term is 25 or 27, the gap was measured once and trusted - measure all three gaps (11 - 6, 16 - 11, 21 - 16); they must agree.",
  },
  {
    n: 2, type: "short",
    question: "A table of values shows - Position: 1, 2, 3, 4 - Term: 9, 13, 17, 21. What is the term at position 5?",
    answer: "25",
    hints: [
      "Ignore positions for a moment: how do the TERMS grow, row to row?",
      "9 -> 13 -> 17 -> 21 grows by the same amount each row.",
      "Add that amount to 21.",
    ],
    wrongFeedback:
      "24 or 26 means the gap was mis-measured - the step from term to term is +4 (13 - 9 = 4, 17 - 13 = 4), so extend 21 by exactly 4.",
  },
  {
    n: 3, type: "mc",
    question: "Which list is an arithmetic sequence?",
    choices: ["2, 4, 8, 16", "5, 9, 13, 17", "1, 2, 4, 7", "3, 6, 5, 9"], answer: "5, 9, 13, 17",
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
    answer: "Not an arithmetic sequence - the gaps are 3, 6, 12, not constant", accept: ["Ben is wrong. Arithmetic requires the SAME amount added each step. The gaps here are 6 - 3 = 3, 12 - 6 = 6, 24 - 12 = 12 - the gaps themselves grow (each number is DOUBLE the one before). Growing is not enough; the gaps must be constant. This is NOT an arithmetic sequence."],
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
    hints: [
      "First extract the constant difference from the given rows.",
      "Extend one position at a time: 5, 6, 7 - writing each term so no step is skipped.",
      "After position 6's term, add the difference one last time.",
    ],
    wrongFeedback:
      "33 is position 6 - the extension must run three full steps past position 4, one per position.",
  },
];
