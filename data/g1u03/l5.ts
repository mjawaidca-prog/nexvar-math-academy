// Lesson G1U03 L5 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U03L5_GOAL =
  "I can compare two numbers and write = or ≠ to show what I found.";

export const G1U03L5_VOCAB = [
  { term: "Equal sign (=)", def: "the sign that says two numbers are the same: 5 = 5." },
  { term: "Not equal sign (≠)", def: "the sign that says two numbers are not the same: 5 ≠ 8." },
  { term: "More", def: "the bigger number when two numbers are compared." },
  { term: "Less", def: "the smaller number when two numbers are compared." },
];

export const G1U03L5_TEACHING = {
  workedExample:
    "Compare 6 and 6. Which sign fits? Step 1: Look at the two numbers: 6 and 6. Step 2: They are the same number. Step 3: Same numbers take the equal sign: 6 = 6.",
  selfExplanation: {
    prompt: "Why does 6 = 6 use the equal sign?",
    choices: [
      "Both numbers are 6, the same.",
      "An equal sign needs adding first.",
    ],
    answer: "Both numbers are 6, the same.",
  },
  paired: "Which sign fits: 9 ___ 9? -> =",
  faded:
    "\"4 and 4 are the same, so 4 ___ 4.\" -> =",
};

export const G1U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which sign fits: 7 ___ 7?",
    choices: ["=", "≠"], answer: "=",
    hints: [
      "Are the two numbers the same or different?",
      "Same numbers take the equal sign; different numbers take the not equal sign.",
      "7 and 7 are the same, so write ___.",
    ],
    wrongFeedback:
      "7 and 7 are the same number. Same numbers take the equal sign: 7 = 7.",
  },
  {
    n: 2, type: "mc",
    question: "Which sign fits: 4 ___ 9?",
    choices: ["=", "≠"], answer: "≠",
    hints: [
      "Are the two numbers the same or different?",
      "Picture two ten frames: one shows 4 dots, one shows 9 dots. They do not match.",
      "Different numbers take the sign that means \"not the same\": ___.",
    ],
    wrongFeedback:
      "4 and 9 are different numbers. Different numbers take the not equal sign: 4 ≠ 9.",
  },
  {
    n: 3, type: "mc",
    question: "Which sign makes this true: 12 ___ 12?",
    choices: ["=", "≠", "+"], answer: "=",
    hints: [
      "What do the two numbers do - match or not match?",
      "They match exactly: 12 and 12. Matching numbers take the sign for \"the same.\"",
      "The sign that means \"the same\" is ___.",
    ],
    wrongFeedback:
      "12 and 12 are the same, so the equal sign fits. The + sign is for adding - it does not compare numbers.",
  },
  {
    n: 4, type: "short",
    question: "A balance has 5 cubes on the left and 5 cubes on the right. Write the sign that fits: 5 ___ 5.",
    answer: "=",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 5, tone: "a" }], label: "5" },
      right: { groups: [{ count: 5, tone: "a" }], label: "5" },
      caption: "The pans sit level: 5 and 5 are equal, so the sign that fits is =.",
    } satisfies VisualSpec,
    hints: [
      "What do level pans tell you about the two numbers?",
      "Level pans mean the numbers are equal - the same on both sides, 5 and 5.",
      "Equal numbers take the sign ___.",
    ],
    wrongFeedback:
      "The pans hold the same number, and they are level. Same numbers take =.",
  },
  {
    n: 5, type: "short",
    question: "Write = or ≠: 15 ___ 9. Also say: is 15 more or less than 9?",
    answer: "≠; 15 is more than 9", accept: ["≠, 15 is more than 9", "≠; more", "≠ more", "≠, more", "not equal; more"],
    hints: [
      "First: are 15 and 9 the same number?",
      "They are different, so the sign says \"not equal.\" Then ask: which number is bigger?",
      "Write ≠, and finish: 15 is ___ than 9.",
    ],
    wrongFeedback:
      "15 and 9 are different, so the sign is ≠. And 15 is the bigger number - 15 is more than 9.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rex writes: 6 ≠ 6. Write the sign that fits: 6 ___ 6.",
    answer: "=", accept: ["It must be 6 = 6", "6 and 6 are equal, so the sign should be ="],
    hints: [
      "What does Rex's sign, ≠, claim about the numbers?",
      "≠ claims the numbers are NOT the same. But look: the numbers are 6 and 6.",
      "6 and 6 ARE the same, so the sign should be ___.",
    ],
    wrongFeedback:
      "≠ means NOT equal. But 6 and 6 are the same number, so Rex needed the equal sign.",
  },
  {
    n: 7, type: "mc",
    question: "One group has 13 counters. Another group has 10 counters. Which sign fits: 13 ___ 10?",
    choices: ["=", "≠"], answer: "≠",
    hints: [
      "What are the two numbers you are comparing?",
      "13 dots and 10 dots would not match on two ten frames - the numbers are different.",
      "Different numbers take the sign ___.",
    ],
    wrongFeedback:
      "13 and 10 are different numbers, so they take ≠.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write = or ≠: 8 ___ 14. Also say: is 8 more or less than 14?",
    answer: "≠; 8 is less than 14", accept: ["≠, 8 is less than 14", "≠; less", "≠ less", "≠, less", "not equal; less"],
    hints: [
      "First: are 8 and 14 the same number?",
      "They are different, so start with the \"not equal\" sign. Then ask: which number is smaller?",
      "Write ≠, and finish: 8 is ___ than 14.",
    ],
    wrongFeedback:
      "8 and 14 are different numbers, so the sign is ≠. 8 is the smaller number - 8 is less than 14.",
  },
];
