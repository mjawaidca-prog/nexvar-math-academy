// Lesson G3U11 L4 - transcribed from curriculum/content/G3U11-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U11L4_GOAL =
  "I can describe how a sequence changes from term to term using operations - like 'add 6 each time' or 'multiply by 2 each time' - and I can use the change to find the next term.";

export const G3U11L4_VOCAB = [
  { term: "Increase", def: "to get bigger. A sequence increases when each term is larger than the one before it." },
  { term: "Decrease", def: "to get smaller. A sequence decreases when each term is smaller than the one before it." },
  { term: "Double", def: "to multiply by 2. Doubling 12 gives 24. A sequence can change by doubling each time." },
  { term: "Halve", def: "to divide by 2, splitting into two equal parts. Halving 12 gives 6. A sequence can change by halving each time." },
];

export const G3U11L4_TEACHING = {
  workedExample:
    "Describe the change in 11, 17, 23, 29. Step 1: Subtract neighbours: 17 − 11 = 6. The first jump is +6. Step 2: Check every jump: 23 − 17 = 6 and 29 − 23 = 6. The jump never changes. Step 3: Describe it: \"add 6 each time.\" Use it: the next term is 29 + 6 = 35. For a shrinking sequence it works the same way: 50, 45, 40, 35 has jumps of −5, so the change is \"subtract 5 each time.\" Say it plainly: a change is only THE change if it works for EVERY jump. Checking one jump is not enough.",
  selfExplanation: {
    prompt: "How do you find the change in 8, 15, 22, 29?",
    choices: [
      "Subtract neighbours: 15 − 8 = 7, and check that it stays 7 - the change is \"add 7 each time\"",
      "Look only at the first term",
    ],
    answer: "Subtract neighbours: 15 − 8 = 7, and check that it stays 7 - the change is \"add 7 each time\"",
  },
  paired: "Describe the change and give the next term: 31, 28, 25, 22. -> Subtract 3 each time (31 − 28 = 3, and it stays 3); next term 19",
  faded:
    "\"In 4, 13, 22, 31, the change is add ___ each time, so the next term is ___.\" -> 9; 40",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 9, max: 37, start: 11,
      points: [
        { value: 11, label: "11" },
        { value: 17, label: "17" },
        { value: 23, label: "23" },
        { value: 29, label: "29" },
        { value: 35, label: "35", tone: "result" },
      ],
      jumps: [
        { from: 11, to: 17, label: "+6" },
        { from: 17, to: 23, label: "+6" },
        { from: 23, to: 29, label: "+6" },
        { from: 29, to: 35, label: "+6" },
      ],
      caption: "Every jump is +6 — 17 − 11, 23 − 17, 29 − 23 all give 6 — so the change is 'add 6 each time,' and the next term is 29 + 6 = 35.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 17, max: 33, start: 31,
      points: [
        { value: 31, label: "31" },
        { value: 28, label: "28" },
        { value: 25, label: "25" },
        { value: 22, label: "22" },
        { value: 19, label: "19", tone: "result" },
      ],
      jumps: [
        { from: 31, to: 28, label: "−3" },
        { from: 28, to: 25, label: "−3" },
        { from: 25, to: 22, label: "−3" },
        { from: 22, to: 19, label: "−3" },
      ],
      caption: "Every jump is −3, so the change is 'subtract 3 each time' — and it stays 3 all the way to the next term, 19.",
    } satisfies VisualSpec,
  },
};

export const G3U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe the change from term to term, and write the next term: 13, 19, 25, 31.",
    answer: "Add 6 each time; next term 37", accept: ["add 6 each time; 37", "Add 6 each time, next term 37", "add 6; 37"],
    visual: {
      kind: "numberLine",
      min: 11, max: 39,
      points: [
        { value: 13, label: "13" },
        { value: 19, label: "19" },
        { value: 25, label: "25" },
        { value: 31, label: "31" },
        { value: 37, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 13, to: 31, hops: 3 }],
      caption: "Check every jump between neighbours — a change is only THE change if it works for every jump. The next landing is marked ?.",
    },
    hints: [
      "Subtract neighbours to find the jump: 19 − 13 = ?",
      "Check the jump stays the same: 25 − 19 and 31 − 25 are also 6.",
      "The change is \"add 6\" - the next term is 31 + 6.",
    ],
    wrongFeedback:
      "Subtract neighbours: 19 − 13 = 6, and it stays 6 for every jump. Then add 6 to the last term.",
  },
  {
    n: 2, type: "short",
    question: "Describe the change from term to term, and write the next term: 60, 52, 44, 36.",
    answer: "Subtract 8 each time; next term 28", accept: ["subtract 8 each time; 28", "Subtract 8 each time, next term 28", "subtract 8; 28"],
    visual: {
      kind: "numberLine",
      min: 26, max: 62,
      points: [
        { value: 60, label: "60" },
        { value: 52, label: "52" },
        { value: 44, label: "44" },
        { value: 36, label: "36" },
        { value: 28, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 60, to: 36, hops: 3 }],
      caption: "The terms are shrinking by the same amount each time. Keep the jumps equal — the next landing is marked ?.",
    },
    hints: [
      "Are the terms growing or shrinking? Subtract: 60 − 52 = ?",
      "Each jump down is 8: 52 − 44 = 8 as well.",
      "The change is \"subtract 8\" - the next term is 36 − 8.",
    ],
    wrongFeedback:
      "The terms shrink by the same amount: 60 − 52 = 8 and 52 − 44 = 8. Keep subtracting 8.",
  },
  {
    n: 3, type: "mc",
    question: "The change from term to term in 5, 15, 45 is:",
    choices: ["Add 10 each time", "Multiply by 3 each time", "Add 30 each time", "Multiply by 5 each time"], answer: "Multiply by 3 each time",
    hints: [
      "Test adding first: 5 → 15 is +10. Is 15 → 45 also +10?",
      "No - it is +30, so no single addition works. Test multiplying: 5 × 3 = 15. Does ×3 work on the next jump too?",
      "15 × 3 = 45 - the change that works every time is multiplying by the same number.",
    ],
    wrongFeedback:
      "Adding fails: 5 → 15 is +10 but 15 → 45 is +30. Multiplying works every time: 5 × 3 = 15 and 15 × 3 = 45.",
  },
  {
    n: 4, type: "short",
    question: "Describe the change from term to term, and write the next term: 12, 21, 30, 39.",
    answer: "Add 9 each time; next term 48", accept: ["add 9 each time; 48", "Add 9 each time, next term 48", "add 9; 48"],
    hints: [
      "Find the jump: 21 − 12 = ? Then check it repeats.",
      "30 − 21 = 9 and 39 − 30 = 9 - the jump is steady.",
      "The change is \"add 9\" - the next term is 39 + 9.",
    ],
    wrongFeedback:
      "Check every jump: 21 − 12 = 9, 30 − 21 = 9, 39 − 30 = 9. Then 39 + 9.",
  },
  {
    n: 5, type: "short",
    question: "Describe the change from term to term, and write the next term: 21, 26, 31, 36.",
    answer: "Add 5 each time; next term 41", accept: ["add 5 each time; 41", "Add 5 each time, next term 41", "add 5; 41"],
    visual: {
      kind: "numberLine",
      min: 19, max: 43,
      points: [
        { value: 21, label: "21" },
        { value: 26, label: "26" },
        { value: 31, label: "31" },
        { value: 36, label: "36" },
        { value: 41, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 21, to: 36, hops: 3 }],
      caption: "The terms grow by the same amount each time — check every jump between neighbours. The next landing is marked ?.",
    },
    hints: [
      "Subtract neighbours to find the jump: 26 − 21 = ?",
      "Check the jump stays the same: 31 − 26 and 36 − 31 are also 5.",
      "The change is \"add 5\" - the next term is 36 + 5.",
    ],
    wrongFeedback:
      "Subtract neighbours: 26 − 21 = 5, and it stays 5 for every jump. Then add 5 to the last term.",
  },
  {
    n: 6, type: "short",
    question: "Describe the change from term to term, and write the next term: 100, 90, 80, 70.",
    answer: "Subtract 10 each time; next term 60", accept: ["subtract 10 each time; 60", "Subtract 10 each time, next term 60", "subtract 10; 60"],
    visual: {
      kind: "numberLine",
      min: 58, max: 102, step: 10,
      points: [
        { value: 100, label: "100" },
        { value: 90, label: "90" },
        { value: 80, label: "80" },
        { value: 70, label: "70" },
        { value: 60, label: "?", tone: "attention" },
      ],
      jumps: [{ from: 100, to: 70, hops: 3 }],
      caption: "Every jump goes down by the same amount. The next landing down is marked ?.",
    },
    hints: [
      "The terms shrink - find by how much: 100 − 90 = ?",
      "Every jump is down 10.",
      "The change is \"subtract 10\" - the next term is 70 − 10.",
    ],
    wrongFeedback:
      "Every jump is down 10. Counting backwards by 10s is a subtract-10 change.",
  },
  {
    n: 7, type: "mc",
    question: "Which sequence has the change \"add 4 each time\"?",
    choices: ["3, 7, 11, 15", "4, 8, 16, 32", "5, 9, 14, 18", "2, 6, 10, 13"], answer: "3, 7, 11, 15",
    hints: [
      "You need a sequence where EVERY jump is +4. Check the jumps inside each choice.",
      "B doubles (×2). C jumps +4, +5, +4 - not steady. D jumps +4, +4, +3 - breaks at the end.",
      "Only one choice has jumps of 4, 4, 4 all the way through.",
    ],
    wrongFeedback:
      "Check EVERY jump. B doubles. C jumps +4, +5, +4 - not steady. D jumps +4, +4, +3 - it breaks at the end. Only A jumps +4, +4, +4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia describes 6, 12, 24, 48 as \"add 6 each time\" because 6 + 6 = 12. Find Mia's mistake and describe the real change.",
    answer: "Mia checked only the first jump. The next jump, 12 → 24, is +12, not +6, so \"add 6\" is not the steady change. The real change is multiply by 2 (double) each time.",
    accept: ["Multiply by 2 (double) each time", "Mia checked only the first jump; the real change is multiply by 2 (double) each time", "It doubles each time", "Double each time", "Multiply by 2"],
    visual: {
      kind: "numberLine",
      min: 4, max: 50,
      points: [
        { value: 6, label: "6" },
        { value: 12, label: "12" },
        { value: 24, label: "24" },
        { value: 48, label: "48" },
      ],
      jumps: [{ from: 6, to: 48, hops: 3 }],
      caption: "Mia checked only the first jump. Look at all three jumps: they do not stay the same size — they grow. A change must work for EVERY jump.",
    },
    hints: [
      "Mia tested only the first jump: 6 → 12 is +6. Test the NEXT jump: 12 → 24 is +?",
      "12 → 24 is +12, not +6, so \"add 6\" cannot be the steady change. Look for a multiplying change: 6 × 2 = 12 and 12 × 2 = 24.",
      "The change that works for every jump is doubling - multiply by 2 each time.",
    ],
    wrongFeedback:
      "A change must work for EVERY jump. Test Mia's rule on the second jump and it breaks; then test ×2: 6 × 2 = 12, 12 × 2 = 24, 24 × 2 = 48.",
  },
  {
    n: 9, type: "short",
    question: "A baker halves a rope of dough again and again: 32 cm, 16 cm, 8 cm, 4 cm. How long is the next piece?",
    answer: "2 cm", accept: ["2"],
    visual: {
      kind: "numberLine",
      min: 0, max: 34,
      points: [
        { value: 32, label: "32 cm" },
        { value: 16, label: "16 cm" },
        { value: 8, label: "8 cm" },
        { value: 4, label: "4 cm" },
        { value: 2, label: "?", tone: "attention" },
      ],
      caption: "Each piece is half the one before — the landings crowd closer and closer together. The next piece's length is marked ?.",
    },
    hints: [
      "\"Halves again and again\" - what operation takes 32 to 16?",
      "Each piece is half the one before: 16 is half of 32, 8 is half of 16, 4 is half of 8 - that is ÷2 each time.",
      "The next piece is half of 4 cm.",
    ],
    wrongFeedback:
      "Each piece is half the one before (÷2 each time): half of 32 is 16, half of 16 is 8, half of 8 is 4. Halve once more.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Describe the change from term to term, and write the next term: 4, 12, 36, 108.",
    answer: "Multiply by 3 each time; next term 324", accept: ["multiply by 3 each time; 324", "Multiply by 3 each time, next term 324", "times 3; 324"],
    hints: [
      "Subtract neighbours first: 12 − 4 = 8, but 36 − 12 = 24. The jumps grow - adding will not work.",
      "Test multiplying: 4 × 3 = 12 and 12 × 3 = 36. Check it once more: 36 × 3 = 108.",
      "The change is \"multiply by 3\" - the next term is 108 × 3.",
    ],
    wrongFeedback:
      "The additions grow (+8, +24), so test multiplying: 4 × 3 = 12, 12 × 3 = 36, 36 × 3 = 108. The change is ×3 - use it once more.",
  },
];
