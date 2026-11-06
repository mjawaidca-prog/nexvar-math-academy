// Lesson G3U11 L3 - transcribed from curriculum/content/G3U11-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U11L3_GOAL =
  "I can read skip-counting sequences - including the rows of the multiplication table - and I can find any missing term by using multiplication: the nth term of counting by k is n × k.";

export const G3U11L3_VOCAB = [
  { term: "Skip counting", def: "counting by the same jump each time, like counting by 4s: 4, 8, 12, 16." },
  { term: "Multiplication table", def: "a chart of multiplication facts in rows and columns. Each row is a skip-counting sequence: the 6-row is counting by 6s." },
  { term: "Missing term", def: "a term that is left blank in a sequence and must be found, like the ___ in 5, 10, ___, 20." },
  { term: "Multiple", def: "a number you land on when you skip count. The multiples of 5 are 5, 10, 15, 20, …" },
];

export const G3U11L3_TEACHING = {
  workedExample:
    "Read the 6-row of the multiplication table: 6, 12, 18, 24, 30, 36. Step 1: This row is counting by 6s - every term is 6 more than the one before. Step 2: Label the positions: 6 is the 1st term, 12 is the 2nd, 18 is the 3rd, 24 is the 4th. Step 3: Each term is its position times 6: the 4th term is 4 × 6 = 24. Multiplication jumps straight to any term - no counting needed. Say it plainly: in a skip-counting sequence, term number × step = the term. The multiplication table is just skip counting written in rows.",
  selfExplanation: {
    prompt: "Why does multiplication find a term faster than counting one by one?",
    choices: [
      "The nth term of counting by k is always n × k, so one multiplication lands right on it",
      "Because counting gets slower for bigger numbers",
    ],
    answer: "The nth term of counting by k is always n × k, so one multiplication lands right on it",
  },
  paired: "Counting by 7s: 7, 14, 21, 28, 35. What is the 5th term? Check it with multiplication. -> 35 - the 5th term is 5 × 7 = 35",
  faded:
    "\"Counting by 8s, the 6th term is 6 × 8 = ___.\" -> 48",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 4, max: 38,
      points: [
        { value: 6, label: "6 — 1st" },
        { value: 12, label: "12 — 2nd" },
        { value: 18, label: "18 — 3rd" },
        { value: 24, label: "24 — 4th", tone: "a" },
        { value: 30, label: "30 — 5th" },
        { value: 36, label: "36 — 6th" },
      ],
      jumps: [{ from: 6, to: 36, hops: 5, label: "+6 each hop" }],
      caption: "The 6-row counts by 6s. Each landing is its position times 6: the 4th landing is 4 × 6 = 24. Multiplication jumps straight to any term.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 5, max: 37,
      points: [
        { value: 7, label: "7" },
        { value: 14, label: "14" },
        { value: 21, label: "21" },
        { value: 28, label: "28" },
        { value: 35, label: "35 — 5th term", tone: "result" },
      ],
      jumps: [{ from: 7, to: 35, hops: 4, label: "+7 each hop" }],
      caption: "Counting by 7s, the 5th landing is 35 — and multiplication agrees: 5 × 7 = 35.",
    } satisfies VisualSpec,
  },
};

export const G3U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count by 3s and write the next term: 21, 24, 27, ___.",
    answer: "30",
    visual: {
      kind: "numberLine",
      min: 19, max: 32,
      points: [
        { value: 21, label: "21" },
        { value: 24, label: "24" },
        { value: 27, label: "27" },
        { value: 30, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 21, to: 27, hops: 2 }],
      caption: "21, 24, 27 grows by the same jump each time. Keep making that jump — the next landing is marked ?.",
    },
    hints: [
      "What is the skip-count step - how much is added each time?",
      "21 to 24 to 27 grows by 3 each time; keep making the same jump.",
      "The next term is 27 + 3.",
    ],
    wrongFeedback:
      "The jumps are +3 each time (21 → 24 → 27). Keep the same jump: 27 + 3.",
  },
  {
    n: 2, type: "short",
    question: "The 7-row of the multiplication table starts 7, 14, 21, 28. What is the 6th term of this row? Use multiplication.",
    answer: "42", accept: ["42 (6 × 7)", "6 × 7 = 42"],
    visual: {
      kind: "numberLine",
      min: 5, max: 44,
      points: [
        { value: 7, label: "7" },
        { value: 14, label: "14" },
        { value: 21, label: "21" },
        { value: 28, label: "28" },
        { value: 42, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 28, to: 42, hops: 2 }],
      caption: "The 7-row so far: 7, 14, 21, 28. Two more hops of the same size reach the 6th landing — marked ?. Its term number times 7 names it.",
    },
    hints: [
      "Which multiplication gives the 6th term of counting by 7s?",
      "Term number × step: the 6th term is 6 × 7.",
      "For 6 × 7: double 3 × 7 = 21, then double the result.",
    ],
    wrongFeedback:
      "The 6th term of counting by 7s is 6 × 7. Do not count on one by one - multiply term number × step.",
  },
  {
    n: 3, type: "mc",
    question: "Which sequence is the 4-row of the multiplication table?",
    choices: ["4, 8, 12, 15", "4, 8, 12, 16", "40, 36, 32, 28", "1, 2, 3, 4"], answer: "4, 8, 12, 16",
    hints: [
      "A table row must count by 4s with no mistakes. Check the steps in each choice.",
      "A stops being +4 at 15, because 12 + 4 = 16, not 15. C counts DOWN by 4.",
      "The correct row is 4, then +4, +4, +4 - four terms landing on the multiples of 4.",
    ],
    wrongFeedback:
      "A table row counts UP by the same step with no mistakes: 4, then +4, +4, +4. Option A breaks the step (12 + 4 is not 15); option C counts down.",
  },
  {
    n: 4, type: "short",
    question: "You count by 9s: 9, 18, 27, … What is the 4th term? Use multiplication.",
    answer: "36", accept: ["36 (4 × 9)", "4 × 9 = 36"],
    hints: [
      "The 4th term of counting by 9s is 4 × what?",
      "It is 4 × 9 - the 9-row running 9, 18, 27, and one jump more.",
      "4 × 9 = 27 + 9.",
    ],
    wrongFeedback:
      "The 4th term of counting by 9s is 4 × 9. Check by counting one more jump from 27.",
  },
  {
    n: 5, type: "short",
    question: "Nia counts her stickers by 5s: 5, 10, 15, 20, 25, 30. What is the 6th term, and what multiplication shows it?",
    answer: "30 - the 6th term is 6 × 5 = 30", accept: ["30", "6 × 5 = 30"],
    hints: [
      "The 6th count lands on the 6th term. Which multiplication matches \"6th term, counting by 5s\"?",
      "It is 6 × 5. As a check, count Nia's numbers: 5 is the 1st, and the last one she said is the 6th.",
      "6 × 5 = 30 - and it matches the last number in her list.",
    ],
    wrongFeedback:
      "Count the numbers Nia said: the 6th one she said is the 6th term. Multiplication says the same thing in one step: 6 × 5.",
  },
  {
    n: 6, type: "short",
    question: "Find the missing term: ___, 14, 21, 28, 35.",
    answer: "7",
    visual: {
      kind: "numberLine",
      min: 5, max: 37,
      points: [
        { value: 7, label: "?", tone: "attention" },
        { value: 14, label: "14" },
        { value: 21, label: "21" },
        { value: 28, label: "28" },
        { value: 35, label: "35" },
      ],
      jumps: [{ from: 14, to: 35, hops: 3 }],
      caption: "The hops are all the same size, so this row counts by one number. The 1st landing — before 14 — is marked ?.",
    },
    hints: [
      "First find the step: 14 to 21 grows by how much?",
      "The step is 7, so this is counting by 7s, and the blank is the 1st term: 1 × 7.",
      "1 × 7 is the number this row starts with.",
    ],
    wrongFeedback:
      "The step is 7 (14 → 21 → 28), so this is counting by 7s and the blank is the 1st term: 1 × 7.",
  },
  {
    n: 7, type: "mc",
    question: "The missing term in 8, 16, 24, ___, 40 is:",
    choices: ["28", "32", "36", "30"], answer: "32",
    visual: {
      kind: "numberLine",
      min: 4, max: 44,
      points: [
        { value: 8, label: "8" },
        { value: 16, label: "16" },
        { value: 24, label: "24" },
        { value: 32, label: "?", tone: "attention" },
        { value: 40, label: "40" },
      ],
      jumps: [{ from: 8, to: 24, hops: 2 }],
      caption: "Counting by 8s: 8, 16, 24, then a missing landing, then 40. The missing landing is the 4th term — 4 × 8.",
    },
    hints: [
      "What step is this sequence using: 8 to 16 to 24?",
      "It counts by 8s, and the blank is the 4th term: 4 × 8.",
      "4 × 8 = 24 + 8.",
    ],
    wrongFeedback:
      "The blank is the 4th term of counting by 8s: 4 × 8 = 32. Check: 24 + 8 = 32 and 32 + 8 = 40.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom fills in the blank in 3, 6, 9, ___, 15 with 13. He says, \"I counted on 4 ones from 9.\" Find Tom's mistake and write the correct missing term.",
    answer: "Tom counted by 1s, but this sequence counts by 3s. The blank is the 4th term: 4 × 3 = 12.",
    accept: ["12", "Tom counted by 1s in a count-by-3s sequence; the missing term is 4 × 3 = 12"],
    visual: {
      kind: "numberLine",
      min: 1, max: 17,
      points: [
        { value: 3, label: "3" },
        { value: 6, label: "6" },
        { value: 9, label: "9" },
        { value: 12, label: "?", tone: "attention" },
        { value: 13, label: "13 — Tom's answer", tone: "b", labelSide: "below" },
        { value: 15, label: "15" },
      ],
      jumps: [{ from: 3, to: 9, hops: 2 }],
      caption: "This sequence counts by 3s, so its landings are 3, 6, 9, and the next landing is marked ?. Tom's 13 sits between landings — counting on by 1s never lands on a counting-by-3s term.",
    },
    hints: [
      "Tom counted on by ones. What does this sequence count by?",
      "3 to 6 to 9 grows by 3, so every jump is +3, not +1. Tom's 13 is four single steps from 9 - the wrong step size.",
      "The blank is the 4th term of counting by 3s: 4 × 3.",
    ],
    wrongFeedback:
      "Tom's step size was wrong - he used steps of 1 in a sequence whose steps are 3. Find the step first, then the position, then multiply.",
  },
  {
    n: 9, type: "short",
    question: "A frog hops by 4s on a number track: 4, 8, 12, 16. It makes one more hop. Where does it land?",
    answer: "20",
    visual: {
      kind: "numberLine",
      min: 2, max: 22,
      points: [
        { value: 4, label: "4" },
        { value: 8, label: "8" },
        { value: 12, label: "12" },
        { value: 16, label: "16" },
        { value: 20, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 4, to: 16, hops: 3, label: "hops of 4" }],
      caption: "The frog sits on the 4th landing, 16. One more hop of the same size lands on the 5th landing — marked ?.",
    },
    hints: [
      "How long is each hop, and which term is the next landing?",
      "Hops are +4. The frog sits on the 4th term (16), so the next landing is the 5th term: 5 × 4.",
      "5 × 4 = 16 + 4.",
    ],
    wrongFeedback:
      "The frog is on the 4th term (16). One more hop of +4 lands on the 5th term: 5 × 4 = 20.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use multiplication to find BOTH missing terms: 7, ___, 21, ___, 35.",
    answer: "14 and 28 - the 2nd term is 2 × 7 = 14 and the 4th term is 4 × 7 = 28",
    accept: ["14 and 28", "14, 28"],
    visual: {
      kind: "numberLine",
      min: 5, max: 37,
      points: [
        { value: 7, label: "7" },
        { value: 14, label: "?", tone: "attention" },
        { value: 21, label: "21" },
        { value: 28, label: "?", tone: "attention" },
        { value: 35, label: "35" },
      ],
      jumps: [{ from: 7, to: 35, hops: 4 }],
      caption: "Two landings are missing: the 2nd and the 4th. Each missing term is its position times the counting number — position × 7.",
    },
    hints: [
      "Find the step first, then give each blank its position: the blanks are the 2nd and 4th terms.",
      "2nd term = 2 × 7; 4th term = 4 × 7.",
      "2 × 7 = 14 sits correctly between 7 and 21; 4 × 7 is two more jumps of 7 past 21.",
    ],
    wrongFeedback:
      "Find each blank's position first. The blanks are the 2nd and 4th terms of counting by 7s, so multiply each position by 7.",
  },
];
