// Lesson G3U05 L6 - created in the Stage D split of L1 (2026-11-04): the
// compensation strategy gets its own lesson. Worked example and
// self-explanation are the maths-teacher panel's copy-ready additions
// (panel/panel-maths-teacher.md, U05 L1); symbols normalised to this unit's
// multiplication / division signs. See panel/stage-d-g3u05-split.md for the
// item mapping.
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L6_GOAL =
  "I can multiply with compensation: change a number to a friendly one, multiply, then fix the change - 9 × 7 is 10 × 7, then take away the extra 7.";

export const G3U05L6_VOCAB = [
  { term: "Compensation", def: "change a number to a friendly one, multiply, then fix the change: 9 × 6 is 10 × 6, then take away the extra 6." },
];

export const G3U05L6_TEACHING = {
  workedExample:
    "9 × 6. 9 groups is hard to count, but 10 groups is easy. Step 1 (build one group too many): 10 × 6 = 60. Step 2 (take the extra group back): I only wanted 9 groups, so take away 1 group of 6: 60 - 6 = 54. So 9 × 6 = 54. The rule: when a factor is 1 below a friendly ten, build the ten, then take one group back.",
  selfExplanation: {
    prompt: "In 9 × 6 = 10 × 6 - 6, we subtract 6 and not 9 because…",
    choices: [
      "We built one extra GROUP, and each group holds 6 — the group size comes back off",
      "We always subtract the smaller number",
    ],
    answer: "We built one extra GROUP, and each group holds 6 — the group size comes back off",
  },
  paired: "9 × 5 -> 10 × 5 = 50; take one group of 5 back: 50 - 5 = 45",
  faded:
    "\"9 × 8: 10 × 8 = 80; take one group of ___ back: 80 - ___ = ___.\" -> 8; 8; 72",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 10, cols: 6, crossedRows: 1, caption: "Build the friendly array: 10 groups of 6 = 60. Cross out the one group too many: 60 − 6 = 54. So 9 × 6 = 54." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 10, cols: 5, crossedRows: 1, caption: "10 × 5 = 50, take one group of 5 back: 50 − 5 = 45." } satisfies VisualSpec,
  },
};

export const G3U05L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use compensation: 9 × 3 = ___",
    answer: "27",
    hints: [
      "Compensation starts with a friendly number. What is 10 × 3?",
      "10 groups of 3 is 30 - that is one group too many.",
      "Take one group of 3 away from 30.",
    ],
    wrongFeedback:
      "10 × 3 = 30, then take back one group of 3: 30 - 3 = 27.",
  },
  {
    n: 2, type: "short",
    question: "Use compensation: 9 × 5 = ___",
    answer: "45",
    hints: [
      "What friendly multiplication is one step away from 9 × 5?",
      "10 × 5 = 50 - one group too many.",
      "Take one group of 5 away from 50.",
    ],
    wrongFeedback:
      "Start at 10 × 5 = 50. Take back one group of 5.",
  },
  {
    n: 3, type: "mc",
    question: "Use compensation. 9 × 7 = ___",
    choices: ["56", "63", "72", "81"], answer: "63",
    hints: [
      "Compensation starts with a friendly number. What is 10 × 7?",
      "10 groups of 7 is 70 - that is one group too many.",
      "Take one group of 7 away from 70.",
    ],
    wrongFeedback:
      "10 × 7 = 70, then take back one group of 7: 70 - 7 = 63. 56 is 8 × 7. 72 is 9 × 8.",
  },
  {
    n: 4, type: "short",
    question: "There are 9 rows of chairs. Each row has 6 chairs. How many chairs are there?",
    answer: "54 chairs", accept: ["54"],
    hints: [
      "Rows of equal size - multiply. Which strategy turns 9 into a friendly number?",
      "10 rows of 6 would be 60 - one row too many.",
      "Take one row of 6 away from 60.",
    ],
    wrongFeedback:
      "9 × 6 by compensation: 10 × 6 = 60, take back one group of 6: 54.",
  },
  {
    n: 5, type: "short",
    question: "Use compensation: 19 × 4 = ___",
    answer: "76",
    visual: { kind: "array", layout: "grid", rows: 20, cols: 4, crossedRows: 1, caption: "19 is 1 below the friendly 20: 20 × 4 = 80, cross out one group of 4 — 76." },
    hints: [
      "19 is 1 below a friendly number. What is 20 × 4?",
      "20 groups of 4 is 80 - one group too many.",
      "Take one group of 4 away from 80.",
    ],
    wrongFeedback:
      "19 × 4 = 20 × 4 - 4: build the friendly 20, then take one group of 4 back: 80 - 4 = 76.",
  },
  {
    n: 6, type: "mc",
    question: "9 × 9 is easiest to compute as...",
    choices: ["10 × 9 - 9", "10 × 9 + 9", "9 × 10 + 10", "9 + 9"], answer: "10 × 9 - 9",
    visual: { kind: "array", layout: "grid", rows: 10, cols: 9, crossedRows: 1, caption: "Which computation builds 10 × 9 and then takes the extra group of 9 back?" },
    hints: [
      "Compensation builds one group too many, then fixes it. Which choice builds a ten?",
      "10 × 9 makes one group too many - the fix must take a group OFF.",
      "Look for the choice that subtracts one group of 9.",
    ],
    wrongFeedback:
      "Compensation builds one group too many, then takes it back OFF: 10 × 9 - 9 = 81. Choice B builds the extra group but never takes it back.",
  },
  {
    n: 7, type: "short",
    question: "Use compensation: 9 × 9 = ___",
    answer: "81",
    hints: [
      "Use the method from the last question: build 10 × 9 first.",
      "10 × 9 = 90 - one group too many.",
      "Take one group of 9 away from 90.",
    ],
    wrongFeedback:
      "10 × 9 = 90, then take back one group of 9: 90 - 9 = 81.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes 9 × 8 by compensation: \"10 × 8 = 80, so 9 × 8 = 80 + 8 = 88.\" Find Leo's mistake and give the correct product.",
    answer: "72", accept: ["Leo built one group TOO MANY, so the extra group must come OFF, not go on: 80 - 8 = 72. Correct product: 72"],
    hints: [
      "Leo built 10 groups but only wanted 9. Did he build too many, or too few?",
      "An extra group was built - the fix must REMOVE it, not add another.",
      "Start at his 80 and take one group of 8 off.",
    ],
    wrongFeedback:
      "Compensation builds one group too many on purpose - then the extra group comes back OFF. Leo added it on instead: 80 + 8 counts 11 groups.",
  },
  {
    n: 9, type: "short",
    question: "Use compensation: 19 × 5 = ___",
    answer: "95",
    hints: [
      "19 is 1 below 20. What is 20 × 5?",
      "20 groups of 5 is 100 - one group too many.",
      "Take one group of 5 away from 100.",
    ],
    wrongFeedback:
      "19 × 5 = 20 × 5 - 5: 100 - 5 = 95. Build the friendly twenty, then take one group back.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use compensation both times: 9 × 6 = ___ and 9 × 4 = ___",
    answer: "54; 36", accept: ["54 and 36", "54, 36"],
    hints: [
      "First: 10 × 6, then take one 6 back. Second: 10 × 4, then take one 4 back.",
      "The two friendly builds are 60 and 40.",
      "Take one group off each build: 60 - 6 and 40 - 4.",
    ],
    wrongFeedback:
      "Both must be right. 9 × 6: 10 × 6 - 6 = 54. 9 × 4: 10 × 4 - 4 = 36.",
  },
];
