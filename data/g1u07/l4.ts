// Lesson G1U07 L4 - transcribed from curriculum/content/G1U07-missing-numbers.md
import type { PracticeItem } from "../u04";

export const G1U07L4_GOAL =
  "I can find a pattern in an addition or subtraction table and use it to find the next fact.";

export const G1U07L4_VOCAB = [
  { term: "Pattern", def: "something that changes (or stays) in the same way, again and again." },
  { term: "Table", def: "facts lined up in rows and columns so we can see a pattern." },
  { term: "Row", def: "a line of facts going across. A column goes down." },
];

export const G1U07L4_TEACHING = {
  workedExample:
    "Read this column of the table: 3 + 1 = 4, 3 + 2 = 5, 3 + 3 = 6. Watch three things: the first number stays 3. The second number grows by 1 each time: 1, 2, 3. The sum grows by 1 each time: 4, 5, 6. So the next fact is 3 + 4 = 7 - the sum grows by 1 again.",
  selfExplanation: {
    prompt: "Why does the sum grow by 1 each time?",
    choices: [
      "We add 1 more each time",
      "The sums are just lucky",
    ],
    answer: "We add 1 more each time",
  },
  paired: "5 + 1 = 6, 5 + 2 = 7, 5 + 3 = 8. What is 5 + 4? -> 9 (the sum grows by 1: 6, 7, 8, 9)",
  faded:
    "\"4 + 2 = 6, 4 + 3 = 7, 4 + 4 = 8. Use the pattern: 4 + 5 = ___\" -> 9",
};

export const G1U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "2 + 1 = 3, 2 + 2 = 4, 2 + 3 = 5. What is 2 + 4?",
    answer: "6",
    hints: [
      "Read the sums out loud: 3, 4, 5. What is happening to them?",
      "Each sum is 1 more than the last. Keep counting the sums up by 1.",
      "The sums go 3, 4, 5, 6 - so 2 + 4 = 6.",
    ],
    wrongFeedback: "The sums climb by 1 each time. After 5 comes 6.",
  },
  {
    n: 2, type: "short",
    question: "6 − 1 = 5, 6 − 2 = 4, 6 − 3 = 3. What is 6 − 4?",
    answer: "2",
    hints: [
      "Read what is left each time: 5, 4, 3. Which way are they moving?",
      "We take away 1 more each time, so what is left drops by 1.",
      "After 3, the next drop lands on 2: 6 − 4 = 2.",
    ],
    wrongFeedback: "What is left drops by 1, not by 2. Keep the drops small: 5, 4, 3, 2.",
  },
  {
    n: 3, type: "mc",
    question: "7 + 1 = 8, 7 + 2 = 9, 7 + 3 = 10. What comes next?",
    choices: ["7 + 4 = 10", "7 + 4 = 11", "8 + 3 = 10"], answer: "7 + 4 = 11",
    hints: [
      "Two things grow in this pattern. Name them.",
      "The second number goes 1, 2, 3, 4. The sums go 8, 9, 10, and grow by 1.",
      "The next sum is 11, and the fact is 7 + 4.",
    ],
    wrongFeedback: "The first number stays 7. Only the second number and the sum grow, each by 1.",
  },
  {
    n: 4, type: "short",
    question: "1 + 1 = 2, 2 + 2 = 4, 3 + 3 = 6. What is 4 + 4?",
    answer: "8",
    hints: [
      "Both numbers grow by 1 each step here. What do the sums do: 2, 4, 6?",
      "The sums climb by 2. Count up by 2s from 6.",
      "6 + 2 = 8, so 4 + 4 = 8.",
    ],
    wrongFeedback: "These sums climb by 2, not 1 - count 2, 4, 6, 8.",
  },
  {
    n: 5, type: "short",
    question: "A table row shows: 9 − 5 = 4, 9 − 4 = 5, 9 − 3 = 6. The number we take away gets smaller by 1. What is 9 − 2?",
    answer: "7",
    hints: [
      "This row runs the other way: we take away less each time. What happens to what is left: 4, 5, 6?",
      "Take away 1 less -> 1 more is left. The left numbers grow by 1.",
      "After 6 comes 7: 9 − 2 = 7.",
    ],
    wrongFeedback: "Taking away less leaves more. The answers grow: 4, 5, 6, 7.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben looks at 4 + 1 = 5, 4 + 2 = 6, 4 + 3 = 7. He says: \"Next is 4 + 4 = 9, because the sum jumps by 2.\" What went wrong?",
    answer: "4 + 4 = 8",
    accept: ["The sums grow by 1, not 2: 5, 6, 7, so the next sum is 8. 4 + 4 = 8.", "8"],
    hints: [
      "Read the sums in order: 5, 6, 7. Count the jump from one sum to the next.",
      "Each jump is just 1: 5, 6, 7, 8.",
      "So the next fact is 4 + 4 = 8 - Ben's jump of 2 was too big.",
    ],
    wrongFeedback: "Check the jumps with your finger: 5 to 6 is 1, 6 to 7 is 1. The next jump is 1 too.",
  },
  {
    n: 7, type: "short",
    question: "5 + 5 = 10, 5 + 6 = 11, 5 + 7 = 12. What is 5 + 8?",
    answer: "13",
    hints: [
      "The first number stays 5. The second number grows by 1. What do the sums do?",
      "The sums grow by 1: 10, 11, 12.",
      "The next sum is 13: 5 + 8 = 13.",
    ],
    wrongFeedback: "Keep the sums climbing by 1: after 12 comes 13.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use the pattern: 3 + 6 = 9, 4 + 6 = 10, 5 + 6 = 11. What is 6 + 6?",
    answer: "12",
    hints: [
      "Which number grows by 1 this time - the first or the second?",
      "The first number climbs 3, 4, 5, 6, and the sums climb with it: 9, 10, 11.",
      "The next sum is 12: 6 + 6 = 12.",
    ],
    wrongFeedback: "Either number can be the growing one. Watch which one changes, then let the sum follow it by 1.",
  },
];
