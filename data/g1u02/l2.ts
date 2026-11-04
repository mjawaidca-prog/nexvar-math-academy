// Lesson G1U02 L2 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";

export const G1U02L2_GOAL =
  "I can count backward from 20 to 0.";

export const G1U02L2_VOCAB = [
  { term: "Count backward", def: "count down, one number at a time." },
  { term: "Back", def: "toward the smaller numbers." },
  { term: "Before", def: "the number that comes just in front." },
];

export const G1U02L2_TEACHING = {
  workedExample:
    "Count back from 10: 10, 9, 8, ___. What number comes next? Step 1: Counting back means the numbers get smaller, one at a time. Step 2: From 10, hop back: 9, then 8. Step 3: One more hop back lands on 7. Model: the 0-20 number line - the finger hops left: 10 -> 9 -> 8 -> 7.",
  selfExplanation: {
    prompt: "When you count back, the numbers get...",
    choices: [
      "smaller",
      "bigger",
    ],
    answer: "smaller",
  },
  paired: "Count back from 15: 15, 14, 13, ___. -> 12",
  faded:
    "\"Count back: 20, 19, 18, ___.\" -> 17",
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
    question: "Count back from 10: 10, 9, ___, 7. Write the missing number.",
    answer: "8",
    hints: [
      "Count back means down. From 9, which way do you hop?",
      "Hop back from 9 on the number line: one hop.",
      "10, 9, ___, 7 - the middle word is \"eight.\"",
    ],
    wrongFeedback:
      "The numbers get smaller: 10, 9, then 8, then 7.",
  },
  {
    n: 3, type: "mc",
    question: "Which number comes next: 17, 16, 15, ___?",
    choices: ["14", "18"], answer: "14",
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
    question: "Count back from 16. Write the next three numbers: 15, ___, ___.",
    answer: "14, 13", accept: ["14,13"],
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
    answer: "18, 17, 15", accept: ["18,17,15"],
    hints: [
      "Hop back one number at a time - no skipping.",
      "From 19: hop to 18, hop to 17, then the given 16.",
      "After 16, one more hop back: the missing numbers are 18, 17, and ___.",
    ],
    wrongFeedback:
      "Hop back one at a time: 20, 19, 18, 17, then the given 16, then 15.",
  },
];
