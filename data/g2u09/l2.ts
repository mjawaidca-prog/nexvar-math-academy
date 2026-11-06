// Lesson G2U09 L2 - transcribed from curriculum/content/G2U09-patterns.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U09L2_GOAL =
  "I can continue a pattern that grows by the same amount each time.";

export const G2U09L2_VOCAB = [
  { term: "Increasing pattern", def: "a pattern whose numbers get bigger by the same amount each time." },
  { term: "Decreasing pattern", def: "a pattern whose numbers get smaller by the same amount each time." },
  { term: "Step", def: "the amount a pattern grows or shrinks from one number to the next." },
  { term: "Continue", def: "to write what comes next in a pattern, following its step." },
];

export const G2U09L2_TEACHING = {
  workedExample:
    "Towers of cubes on 4 days: Day 1: 4 cubes. Day 2: 6 cubes. Day 3: 8 cubes. Day 4: 10 cubes. Step 1 - FIND THE STEP: 4 -> 6 is +2. 6 -> 8 is +2. 8 -> 10 is +2. The step is +2, every time. Step 2 - NAME IT: the numbers get bigger by the same amount - this is an increasing pattern. Step 3 - CONTINUE: Day 5 is 10 + 2 = 12 cubes. Say it plainly: first find the step, then add it on. The step never changes inside one pattern.",
  selfExplanation: {
    prompt: "Why must you check every jump, not just the first one?",
    choices: [
      "The step must be the same for EVERY jump, or it is a different pattern",
      "Checking is faster",
      "Checking the first jump is enough, because the rest always match",
    ],
    answer: "The step must be the same for EVERY jump, or it is a different pattern",
  },
  paired: "Numbers: 5, 15, 25, 35. What is the step, and what comes next? -> Step +10; next 45",
  faded:
    "\"A pattern grows by 3: 2, 5, 8, ___. The step is ___, and the next number is ___.\" -> +3; 11",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 14, start: 4,
      jumps: [
        { from: 4, to: 6, label: "+2" },
        { from: 6, to: 8, label: "+2" },
        { from: 8, to: 10, label: "+2" },
        { from: 10, to: 12, label: "+2" },
      ],
      caption: "The towers grow 4, 6, 8, 10. Every jump is +2 \u2014 an increasing pattern with a steady step. Day 5: 10 + 2 = 12 cubes.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 50, start: 5,
      jumps: [
        { from: 5, to: 15, label: "+10" },
        { from: 15, to: 25, label: "+10" },
        { from: 25, to: 35, label: "+10" },
        { from: 35, to: 45, label: "+10" },
      ],
      caption: "Step +10 every time: 5, 15, 25, 35 \u2014 next is 45.",
    } satisfies VisualSpec,
  },
};

export const G2U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "2, 4, 6, 8, __. What number comes next?",
    answer: "10",
    hints: [
      "How much does the pattern grow from 2 to 4?",
      "Every jump is the same: +2.",
      "Add the step to the last number, 8.",
    ],
    wrongFeedback:
      "Find the step first: each number is 2 more than the one before. Add the step to 8.",
  },
  {
    n: 2, type: "short",
    question: "6, 16, 26, 36, __. What number comes next?",
    answer: "46",
    hints: [
      "Look at the jump from 6 to 16. How big is it?",
      "The step is +10, and it repeats: 16 -> 26 -> 36.",
      "Add 10 to 36.",
    ],
    wrongFeedback:
      "The jumps are +10 each time. Continue by adding 10 to 36.",
  },
  {
    n: 3, type: "mc",
    question: "In the pattern 3, 6, 9, 12, the numbers grow by...",
    choices: ["1", "2", "3", "10"], answer: "3",
    hints: [
      "Pick any two neighbours and subtract.",
      "6 - 3 = 3, and 12 - 9 = 3 as well.",
      "The step you found twice is the answer.",
    ],
    wrongFeedback:
      "Check a jump: 3 -> 6 adds 3, and every other jump adds 3 too.",
  },
  {
    n: 4, type: "short",
    question: "20, 18, 16, 14, __. What number comes next?",
    answer: "12",
    hints: [
      "Are the numbers getting bigger or smaller?",
      "Smaller - each is 2 less: a step of -2.",
      "Take the step away from 14.",
    ],
    wrongFeedback:
      "This pattern steps down: each number is 2 less. Subtract the step from 14.",
    visual: {
      kind: "numberLine",
      min: 8, max: 22, start: 20,
      jumps: [
        { from: 20, to: 18, label: "\u22122" },
        { from: 18, to: 16, label: "\u22122" },
        { from: 16, to: 14, label: "\u22122" },
        { from: 14, to: 12, label: "\u22122" },
      ],
      caption: "20, 18, 16, 14: the jumps go backward by 2 \u2014 a decreasing pattern. Next: 12.",
    } satisfies VisualSpec,
  },
  {
    n: 5, type: "short",
    question: "Sam saves 10 cents each day. Day 1: 10 cents. Day 2: 20 cents. Day 3: 30 cents. How many cents on Day 5?",
    answer: "50 cents", accept: ["50"],
    hints: [
      "What is the step in Sam's savings?",
      "+10 cents each day. Write Day 4 first.",
      "Day 4: 40. Day 5 is one more +10 step.",
    ],
    wrongFeedback:
      "The step is +10. Count on: Day 4 is 40, then Day 5 is one more step.",
  },
  {
    n: 6, type: "short",
    question: "7, 10, 13, 16, __, __. Write the next 2 numbers.",
    answer: "19, 22",
    hints: [
      "Find the step: 7 -> 10.",
      "The step is +3, used two more times.",
      "16 + 3 is the first new number; add 3 once more.",
    ],
    wrongFeedback:
      "The step is +3. Add 3 to 16, then add 3 again.",
    visual: {
      kind: "numberLine",
      min: 5, max: 24, start: 7,
      jumps: [
        { from: 7, to: 10, label: "+3" },
        { from: 10, to: 13, label: "+3" },
        { from: 13, to: 16, label: "+3" },
        { from: 16, to: 19, label: "+3" },
        { from: 19, to: 22, label: "+3" },
      ],
      caption: "Jumps of +3: 7, 10, 13, 16, 19, 22.",
    } satisfies VisualSpec,
  },
  {
    n: 7, type: "mc",
    question: "Which pattern is decreasing?",
    choices: ["5, 10, 15, 20", "2, 4, 6, 8", "30, 28, 26, 24", "11, 21, 31, 41"], answer: "30, 28, 26, 24",
    hints: [
      "Decreasing means going down. Cross out the patterns that go up.",
      "A, B, and D all climb.",
      "The one pattern stepping down by the same amount is left.",
    ],
    wrongFeedback:
      "Decreasing means the numbers get smaller by the same step: only C steps down (-2).",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana writes: 4, 8, 12, 15. She says it grows by the same amount each time. Why is Ana wrong?",
    choices: ["The jumps are +4, +4, then +3 — growing by 4 would make the last number 16, not 15", "Ana is right — the numbers get bigger", "The pattern should grow by 3 every time"], answer: "The jumps are +4, +4, then +3 — growing by 4 would make the last number 16, not 15",
    hints: [
      "Write the 3 jumps: 4 -> 8, 8 -> 12, 12 -> 15.",
      "Two jumps are +4. The third jump is not.",
      "One jump being +3 breaks \"the same amount each time.\"",
    ],
    wrongFeedback:
      "Check every jump, not just the first: 4 -> 8, 8 -> 12, 12 -> 15. One jump is a different size.",
    visual: {
      kind: "numberLine",
      min: 2, max: 18, start: 4,
      jumps: [
        { from: 4, to: 8, label: "+4" },
        { from: 8, to: 12, label: "+4" },
        { from: 12, to: 15, label: "+3" },
      ],
      caption: "Read the jump labels: +4, +4, then only +3. The last jump breaks the pattern \u2014 growing by 4 would land on 16, not 15.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "Rows of counters: Row 1 has 3, Row 2 has 5, Row 3 has 7. How many counters are in Row 5?",
    answer: "11 counters", accept: ["11"],
    hints: [
      "What is the step from row to row?",
      "+2 each row. You need Row 4 first, then Row 5.",
      "Row 4: 9 counters. Add the step once more.",
    ],
    wrongFeedback:
      "The step is +2. Keep going: Row 4 is 9, and Row 5 is one more step.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [3, 5, 7, 9, 11],
      caption: "The rows of counters grow by 2 each time: 3, 5, 7, 9, 11. Row 5 has 11 counters.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) In 12, 22, 32, 42, by how much does the pattern grow? (b) Write the next 2 numbers. (c) Is 50, 40, 30 increasing or decreasing?",
    answer: "(a) By 10 (b) 52, 62 (c) Decreasing", accept: ["by 10; 52, 62; decreasing", "10; 52, 62; Decreasing", "10; 52, 62; decreasing", "By 10. 52, 62. Decreasing."],
    hints: [
      "(a) Subtract: 22 - 12. (b) Add that step to 42, twice. (c) Compare 50 and 30 - which way is the pattern heading?",
      "(a) The step is a round number. (b) 42 + step, then + step again. (c) Numbers shrink -> the pattern's name matches.",
      "(a) Say the step. (b) Write both new numbers. (c) Pick the word for shrinking patterns.",
    ],
    wrongFeedback:
      "(a) Subtract neighbours: 22 - 12. (b) Add the step twice. (c) The numbers get smaller each time.",
  },
];
