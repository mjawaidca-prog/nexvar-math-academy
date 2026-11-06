// Lesson G2U06 L2 - transcribed from curriculum/content/G2U06-unit-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U06L2_GOAL =
  "I can name 1 part of a whole split into equal parts: 1/2, 1/3, 1/4, all the way to 1/10.";

export const G2U06L2_VOCAB = [
  { term: "Unit fraction", def: "1 part of a whole split into equal parts, like 1/4." },
  { term: "Half", def: "1 part when a whole is split into 2 equal parts: 1/2." },
  { term: "Third", def: "1 part when a whole is split into 3 equal parts: 1/3." },
  { term: "Fourth", def: "1 part when a whole is split into 4 equal parts: 1/4." },
];

export const G2U06L2_TEACHING = {
  workedExample:
    "A circle is split into 4 equal parts. 1 part is shaded. What fraction is shaded? Step 1: Count the equal parts in the whole: 4. Step 2: Count the shaded parts: 1. Step 3: 1 of 4 equal parts is 1/4 - say it: \"one fourth.\"",
  selfExplanation: {
    prompt: "In 1/4, the 4 tells you:",
    choices: [
      "how many parts are shaded",
      "how many equal parts the whole is split into",
      "how many wholes there are",
    ],
    answer: "how many equal parts the whole is split into",
  },
  paired: "A bar is split into 2 equal parts. 1 part is shaded. What fraction is shaded? -> 1/2 (one half)",
  faded:
    "\"A strip is split into 3 equal parts. 1 part is shaded. The shaded part is ___.\" -> 1/3 (one third)",
  visuals: {
    workedExample: { kind: "circle", sectors: [{ angle: 90, tone: "a", label: "1/4" }, { angle: 90 }, { angle: 90 }, { angle: 90 }], caption: "Count the equal parts in the whole: 4. Count the shaded parts: 1. 1 of 4 equal parts is 1/4 — say it: \"one fourth.\"" } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 1 }], caption: "A bar in 2 equal parts, 1 part shaded: 1/2 — one half." } satisfies VisualSpec,
  },
};

export const G2U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is split into 2 equal parts. 1 part is shaded. What fraction is shaded?",
    answer: "1/2", accept: ["one half"],
    hints: [
      "How many equal parts is the whole split into?",
      "Picture the rectangle: 2 parts, 1 shaded. The fraction names 1 part out of that count.",
      "1 of 2 equal parts is written 1/__.",
    ],
    wrongFeedback:
      "Count the equal parts in the whole: 2. 1 of 2 equal parts is 1/2 - one half.",
  },
  {
    n: 2, type: "short",
    question: "A circle is split into 3 equal parts. 1 part is shaded. What fraction is shaded?",
    answer: "1/3", accept: ["one third"],
    visual: { kind: "circle", sectors: [{ angle: 120, tone: "a", label: "1/3" }, { angle: 120 }, { angle: 120 }], caption: "3 equal parts, 1 shaded: 1/3." },
    hints: [
      "Count the equal parts in the circle first.",
      "1 shaded part out of 3 equal parts - the count goes under the 1.",
      "1 of 3 equal parts is written 1/__.",
    ],
    wrongFeedback:
      "The whole has 3 equal parts, and 1 is shaded: 1 of 3 equal parts is 1/3 - one third.",
  },
  {
    n: 3, type: "mc",
    question: "A whole is split into 4 equal parts. 1 part is called:",
    choices: ["1/3", "1/4", "1/5"], answer: "1/4",
    hints: [
      "The name of 1 part comes from the number of equal parts. How many are there?",
      "4 equal parts: 1 part is a \"fourth.\" Match the word to the symbol.",
      "One fourth is written 1/__.",
    ],
    wrongFeedback:
      "The name counts the equal parts in the whole. The whole has 4 equal parts, so 1 part is 1/4.",
  },
  {
    n: 4, type: "short",
    question: "A strip is split into 6 equal parts. 1 part is shaded. What fraction is shaded?",
    answer: "1/6", accept: ["one sixth"],
    visual: { kind: "fraction", bars: [{ label: "1/6", parts: 6, shaded: 1 }], caption: "6 equal parts, 1 shaded: 1/6." },
    hints: [
      "How many equal parts are in the whole strip?",
      "1 shaded part; the whole count is 6.",
      "1 of 6 equal parts is written 1/__ - one sixth.",
    ],
    wrongFeedback:
      "Count the equal parts: 6. 1 of 6 equal parts is written 1/6 - one sixth.",
  },
  {
    n: 5, type: "short",
    question: "Ana cuts a ribbon into 5 equal parts. She uses 1 part. What fraction of the ribbon did she use?",
    answer: "1/5", accept: ["one fifth"],
    visual: { kind: "fraction", bars: [{ label: "1/5", parts: 5, shaded: 1 }], caption: "Ana's ribbon in 5 equal parts. The shaded part is the 1 part she uses: 1/5." },
    hints: [
      "The ribbon is 1 whole. Into how many equal parts did Ana cut it?",
      "She used 1 of those parts. The fraction names 1 part out of the whole count.",
      "1 of 5 equal parts is 1/__ of the ribbon.",
    ],
    wrongFeedback:
      "The ribbon is 1 whole in 5 equal parts. Ana used 1 of the 5 parts: 1/5 of the ribbon.",
  },
  {
    n: 6, type: "short",
    question: "Write the unit fraction for 1 part of 8 equal parts.",
    answer: "1/8", accept: ["one eighth"],
    hints: [
      "A unit fraction always has 1 as its count of parts taken. What is the count of parts in the whole?",
      "Write 1 over the count of equal parts.",
      "1 part of 8 equal parts is 1/__.",
    ],
    wrongFeedback:
      "1 part, out of 8 equal parts in the whole: write 1 over the count of parts - 1/8.",
  },
  {
    n: 7, type: "mc",
    question: "What does the 7 in 1/7 tell you?",
    choices: ["7 parts are shaded", "The whole is split into 7 equal parts", "There are 7 wholes"], answer: "The whole is split into 7 equal parts",
    hints: [
      "In 1/7, which number counts the parts in the whole?",
      "The 1 counts the parts talked about; the other number counts all the equal parts.",
      "The 7 tells you the whole is split into ___ equal parts.",
    ],
    wrongFeedback:
      "The number under the 1 counts the equal parts in the whole. Here the whole is split into 7 equal parts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"1 part of 3 equal parts is 1/2.\" What is the right fraction?",
    answer: "1/3", accept: ["No. It is 1/3", "No - 1/3", "one third"],
    visual: { kind: "fraction", bars: [{ label: "1/3", parts: 3, shaded: 1 }], caption: "Count the equal parts first: there are 3, not 2. One part of 3 equal parts is 1/3 — Ben is wrong." },
    hints: [
      "Ben's whole is split into how many equal parts?",
      "The fraction's name must use that count: 3 equal parts means each part is a third.",
      "Ben is wrong: 1 part of 3 equal parts is 1/__.",
    ],
    wrongFeedback:
      "Ben named the wrong count. The whole is split into 3 equal parts, so 1 part is 1/3, not 1/2.",
  },
  {
    n: 9, type: "short",
    question: "A pie is split into 10 equal parts. Dad takes 1 part. What fraction did Dad take?",
    answer: "1/10", accept: ["one tenth"],
    visual: { kind: "circle", sectors: [{ angle: 36, tone: "a", label: "1/10" }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }], caption: "The pie is split into 10 equal parts. Dad's 1 part is 1/10." },
    hints: [
      "How many equal parts is the pie split into?",
      "Dad took 1 part. Name 1 part out of the whole count of 10.",
      "1 of 10 equal parts is 1/__ of the pie.",
    ],
    wrongFeedback:
      "Count the equal parts in the pie: 10. Dad took 1 of them: 1/10 of the pie.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A whole is split into 9 equal parts. Write the fraction for 1 part.",
    answer: "1/9", accept: ["one ninth"],
    visual: { kind: "fraction", bars: [{ label: "1/9", parts: 9, shaded: 1 }], caption: "1 part of 9 equal parts: 1/9." },
    hints: [
      "Count the equal parts in the whole.",
      "Write 1 over that count - that is the unit fraction for 1 part.",
      "1 part of 9 equal parts is written 1/__.",
    ],
    wrongFeedback:
      "1 part of a whole in 9 equal parts is 1 over 9: 1/9 - one ninth.",
  },
];
