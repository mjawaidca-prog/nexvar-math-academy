// Lesson U01 L5 — transcribed from curriculum/content/U01-L5-adding-integers.md
import type { PracticeItem } from "../u04";

export const U01L5_GOAL =
  "I can add any two integers using number-line movement and zero pairs: same signs - add the distances and keep the sign; different signs - cancel zero pairs and see what is left.";

export const U01L5_VOCAB = [
  { term: "Integer", def: "a whole number that can be positive, negative, or zero (review from L1)." },
  { term: "Sum", def: "the result of an addition. -3 + (-2) has sum -5." },
  { term: "Zero pair", def: "one positive and one negative counter, worth 0 together (review from L4 - today it becomes the main adding tool)." },
];

export const U01L5_TEACHING = {
  workedExample:
    "-3 + (-2). Step 1: On the number line, start at -3. Adding a negative moves LEFT. Step 2: Move 2 more units left: -3, then -4, then -5. So -3 + (-2) = -5. Step 3: Counters agree: 3 negative counters plus 2 more negative counters is 5 negative counters. Same sign, so the distances add (3 + 2 = 5) and the sign stays negative. Model both ways, side by side: line movement with two leftward arrows, AND the counter mat. When both numbers pull the same way, you end up further from zero in that direction. The sign of the sum is the sign they share.",
  selfExplanation: {
    prompt: "-4 + (-4) is negative because...",
    choices: [
      "Both addends are negative, so the moves keep going left, away from zero",
      "Answers are always negative in this unit",
    ],
    answer: "Both addends are negative, so the moves keep going left, away from zero",
  },
  paired: "4 + 3, shown as movement: start at 4, move 3 right: 7",
  faded: "\"-4 + (-1): start at -4, move ___ unit left, land on ___.\" -> 1; -5",
};

export const U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "-4 + (-3) = ___",
    answer: "-7",
    hints: [
      "Same sign or different signs? Which direction do both moves go?",
      "Start at -4 on the line and move 3 more left.",
      "Both negative: distances add, 4 + 3 = 7, sign stays negative: -7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "6 + (-2) = ___",
    answer: "4",
    hints: [
      "Different signs - what cancels first?",
      "Two zero pairs cancel; from 6 positive counters, 4 positives remain. On the line: start at 6, move 2 left.",
      "6 + (-2) = 4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "-5 + 5 =",
    choices: ["-10", "10", "0", "-5"], answer: "0",
    hints: [
      "What do we call a pair of numbers like -5 and 5?",
      "Five zero pairs on the mat - what is their total worth?",
      "They are additive inverses, so the sum is 0.",
    ],
  },
  {
    n: 4, type: "short",
    question: "-8 + 3 = ___",
    answer: "-5",
    hints: [
      "Which magnitude is bigger, 8 or 3 - so which sign wins?",
      "Cancel 3 zero pairs from 8 negative counters and count what remains.",
      "Five negative counters remain: -5.",
    ],
  },
  {
    n: 5, type: "short",
    question: "It was -6°C at sunrise. The temperature rose 4 degrees by noon. What is the temperature at noon?",
    answer: "-2°C", accept: ["-2"],
    hints: [
      "A rise is a positive move - write the addition.",
      "Start at -6 on the thermometer and move up 4.",
      "-6 + 4 = -2, so the temperature is -2°C - still below zero.",
    ],
    wrongFeedback:
      "Keep tracking position on the line. -6 + 4 ends at -2 - you moved toward zero but did not reach it.",
  },
  {
    n: 6, type: "mc",
    question: "7 + (-10) =",
    choices: ["-17", "17", "-3", "3"], answer: "-3",
    hints: [
      "Different signs: compare magnitudes 7 and 10 - which side has counters left over?",
      "Seven zero pairs cancel; 3 negative counters remain.",
      "7 + (-10) = -3. (Adding the magnitudes and keeping the sign gives the -17 trap.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "-9 + (-4) = ___",
    answer: "-13",
    hints: [
      "Both moves go the same direction - which one?",
      "Start at -9, move 4 left on the line.",
      "Distances add: 9 + 4 = 13, sign negative: -13.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes: \"-5 + 2 = -7, because 5 + 2 = 7 and I keep the negative sign.\" Find Leo's mistake and write the correct sum.",
    answer: "-3", accept: ["-5 + 2 = -3"],
    hints: [
      "Lay out 5 negative and 2 positive counters. Do all the negatives survive?",
      "Each positive cancels one negative - how many negatives are left standing?",
      "5 - 2 = 3 negatives remain, so the sum is -3, not -7.",
    ],
    wrongFeedback:
      "You added 5 and 2 as if both numbers pulled the same way. They don't - positive counters cancel negative ones. Cancel the zero pairs first, then count what is left: -5 + 2 = -3.",
  },
  {
    n: 9, type: "short",
    question: "Sam owed $8, so his balance was -$8. He earned $5 and put it in the bank. What is his balance now?",
    answer: "-$3", accept: ["-3"],
    hints: [
      "Write the balance and the earning as signed numbers and add them.",
      "On the line: start at -8, earning moves you right 5.",
      "-8 + 5 = -3: the balance is -$3.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - mixed-sign sum, bigger numbers",
    question: "-12 + 7 = ___",
    answer: "-5",
    hints: [
      "Compare magnitudes first: 12 vs 7 - which sign will the sum have?",
      "Cancel 7 zero pairs against 12 negative counters.",
      "12 - 7 = 5 negative counters remain: -5.",
    ],
    wrongFeedback:
      "The sign of the sum belongs to the number with the bigger magnitude. Compare the magnitudes first - in -12 + 7, 12 wins, so the answer is negative.",
  },
];
