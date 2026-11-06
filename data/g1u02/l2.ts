// Lesson G1U02 L2 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U02L2_GOAL =
  "I can count backward from 20 to 0.";

export const G1U02L2_VOCAB = [
  { term: "Count backward", def: "count down, one number at a time." },
  { term: "Back", def: "toward the smaller numbers." },
  { term: "Before", def: "the number that comes just in front." },
];

export const G1U02L2_TEACHING = {
  workedExample:
    "Count back from 10: 10, 9, 8, ___. What number comes next? Step 1: Counting back means the numbers get smaller, one at a time. Step 2: From 10, hop back: 9, then 8. Step 3: One more hop back lands on 7. Say it as you hop: 10, 9, 8, 7. Each hop back says one smaller number.",
  selfExplanation: {
    prompt: "When you count back, the numbers get...",
    choices: [
      "smaller",
      "bigger",
      "stay the same",
    ],
    answer: "smaller",
  },
  paired: "Count back from 15: 15, 14, 13, ___. -> 12",
  faded:
    "\"Count back: 20, 19, 18, ___.\" -> 17",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 20, start: 10, jumps: [{ from: 10, to: 7, hops: 3 }], caption: "Counting back, the finger hops left: 10, 9, 8, 7." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 20, start: 15, jumps: [{ from: 15, to: 12, hops: 3 }], caption: "Hop back from 15: 14, 13, 12." } satisfies VisualSpec,
  },
};

export const G1U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count back: 14, 13, ___, 11. Write the missing number.",
    answer: "12",
    hints: [
      "Are the numbers getting bigger or smaller?",
      "Hop back on the number line from 13: one hop lands on the missing number.",
      "Say the count slowly: 14, 13, ___, 11 - the missing word is \"twelve.\"",
    ],
    wrongFeedback:
      "Hop back one at a time: 14, 13, then 12, then 11.",
  },
  {
    n: 2, type: "short",
    question: "Count back from 12: 12, 11, ___, 9. Write the missing number.",
    answer: "10",
    hints: [
      "Count back means down. From 11, which way do you hop?",
      "Hop back from 11 on the number line: one hop.",
      "12, 11, ___, 9 - the middle word is \"ten.\"",
    ],
    wrongFeedback:
      "The numbers get smaller: 12, 11, then 10, then 9.",
  },
  {
    n: 3, type: "mc",
    question: "Which number comes next: 17, 16, 15, ___?",
    choices: ["14", "18", "13"], answer: "14",
    hints: [
      "Is this count going up or down?",
      "The numbers shrink: 17, 16, 15 - keep shrinking by one.",
      "One less than 15 is ___ - pick the smaller choice.",
    ],
    wrongFeedback:
      "Counting back makes numbers smaller. After 15 comes 14. 18 is bigger - that is counting forward.",
  },
  {
    n: 4, type: "short",
    question: "Count back from 20 and stop after 2 hops: 20, 19, ___. Write the last number.",
    answer: "18",
    hints: [
      "How many hops back do you take from 20?",
      "Hop: 19 is the first hop. Hop again.",
      "The second hop lands one below 19: ___.",
    ],
    wrongFeedback:
      "Hop back from 20: 19 is one hop, 18 is two hops.",
  },
  {
    n: 5, type: "short",
    question: "Count back: 3, 2, 1, ___. Write the missing number.",
    answer: "0",
    hints: [
      "Where does counting back end?",
      "The last number is the number for \"none.\"",
      "After 1, the count lands on ___.",
    ],
    wrongFeedback:
      "Counting back ends at zero, the number for none. After 1 comes 0.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue counts back: 11, 10, 9, 7, 6. What number did Sue skip?",
    answer: "8",
    visual: { kind: "numberLine", min: 4, max: 13, points: [{ value: 11, label: "11" }, { value: 10, label: "10" }, { value: 9, label: "9" }, { value: 8, label: "?", tone: "attention" }, { value: 7, label: "7" }, { value: 6, label: "6" }], caption: "Sue's count jumps from 9 straight to 7. The point marked ? is the number she skipped." } satisfies VisualSpec,
    hints: [
      "Say Sue's numbers slowly: 11, 10, 9, 7, 6.",
      "One number between 9 and 7 is missing.",
      "Count back 9, ___, 7 - the middle word is the one Sue skipped.",
    ],
    wrongFeedback:
      "Say Sue's numbers slowly. Between 9 and 7 there is a number she never said.",
  },
  {
    n: 7, type: "short",
    question: "Count back: 16, 15, ___, ___. Write the missing numbers.",
    answer: "14, 13", accept: ["14,13", "14 13"],
    hints: [
      "Start at 15 and hop back twice.",
      "First hop: 14. Second hop: one more back.",
      "The two numbers are 14 and ___.",
    ],
    wrongFeedback:
      "Hop back from 15: 14 is one hop, 13 is two hops.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count backward from 20: 20, 19, ___, ___, 16, ___. Write the missing numbers.",
    answer: "18, 17, 15", accept: ["18,17,15", "18 17 15"],
    visual: { kind: "numberLine", min: 13, max: 21, start: 20, jumps: [{ from: 20, to: 15, hops: 5 }], caption: "Hop back one at a time from 20: 19, 18, 17, 16, 15." } satisfies VisualSpec,
    hints: [
      "Hop back one number at a time - no skipping.",
      "From 19: hop to 18, hop to 17, then the given 16.",
      "After 16, one more hop back: the missing numbers are 18, 17, and ___.",
    ],
    wrongFeedback:
      "Hop back one at a time: 20, 19, 18, 17, then the given 16, then 15.",
  },
];
