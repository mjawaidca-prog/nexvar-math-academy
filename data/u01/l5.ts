// Lesson U01 L5 — transcribed from curriculum/content/U01-L5-adding-integers.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L5_GOAL =
  "I can add any two integers using number-line movement and zero pairs: same signs - add the distances and keep the sign; different signs - cancel zero pairs and see what is left.";

export const U01L5_VOCAB = [
  { term: "Integer", def: "a whole number that can be positive, negative, or zero (review from L1)." },
  { term: "Sum", def: "the result of an addition. -3 + (-2) has sum -5." },
  { term: "Zero pair", def: "one positive and one negative counter, worth 0 together (review from L4 - today it becomes the main adding tool)." },
];

export const U01L5_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "-3 + (-2). Step 1: On the number line, start at -3. Adding a negative moves LEFT. Step 2: Move 2 more units left: -3, then -4, then -5. So -3 + (-2) = -5. Step 3: Counters agree: 3 negative counters plus 2 more negative counters is 5 negative counters. Same sign, so the distances add (3 + 2 = 5) and the sign stays negative. When both numbers pull the same way, you end up further from zero in that direction. The sign of the sum is the sign they share.",
  selfExplanation: {
    prompt: "-4 + (-4) is negative because...",
    choices: [
      "Both addends are negative, so the moves keep going left, away from zero",
      "Because any answer with two minuses is the smaller number",
    ],
    answer: "Both addends are negative, so the moves keep going left, away from zero",
  },
  paired: "4 + 3, shown as movement: start at 4, move 3 right: 7",
  faded: "\"-4 + (-1): start at -4, move ___ unit left, land on ___.\" -> 1; -5",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -6, max: 1, start: -3,
      jumps: [{ from: -3, to: -5, label: "+ (−2)" }],
      caption: "Start at −3. Adding a negative moves left 2: land on −5.",
    },
    paired: {
      kind: "numberLine", min: 0, max: 8, start: 4,
      jumps: [{ from: 4, to: 7, label: "+ 3" }],
      caption: "Start at 4, move 3 right: 7.",
    },
  },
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
    wrongFeedback:
      "Both addends pull left, so the distances add instead of cancelling. Start at -4 and move 3 more left: -5, -6, -7, so -4 + (-3) = -7.",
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
    wrongFeedback:
      "Different signs do not add straight to 8 - the negative counters cancel positives first. 6 HAVE chips and 2 OWE chips make 2 zero pairs, leaving 4 HAVE chips, so 6 + (-2) = 4.",
    visual: {
      kind: "numberLine", min: -1, max: 7, start: 6,
      jumps: [{ from: 6, to: 4, label: "+ (−2)" }],
      caption: "Start at 6. Adding −2 moves left 2 — two zero pairs cancel — and lands on 4.",
    },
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
    wrongFeedback:
      "Adding the distances to get -10 or 10 treats -5 and 5 as if they pulled the same way. They are opposites: 5 negative counters and 5 positive counters form 5 zero pairs worth 0, so -5 + 5 = 0.",
  },
  {
    n: 4, type: "short",
    question: "-8 + 3 = ___",
    answer: "-5",
    hints: [
      "Different signs - which addend is further from zero, 8 or 3? After cancelling, that side still has counters left - its sign is the sum's sign.",
      "Cancel 3 zero pairs from 8 negative counters and count what remains.",
      "Five negative counters remain: -5.",
    ],
    wrongFeedback:
      "Adding 8 and 3 to get -11 ignores the cancelling - the signs are different, so zero pairs form first. 8 OWE chips and 3 HAVE chips: 3 pairs cancel, 5 OWE chips are left standing, so -8 + 3 = -5.",
    visual: {
      kind: "numberLine", min: -9, max: 1, start: -8,
      jumps: [{ from: -8, to: -5, label: "+ 3" }],
      caption: "Start at −8. Adding 3 moves right 3 — three zero pairs cancel — and 5 negative counters are left standing: −5.",
    },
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
    visual: {
      kind: "numberLine", min: -7, max: 1, start: -6,
      jumps: [{ from: -6, to: -2, label: "+ 4" }],
      caption: "−6 + 4 = −2°C at noon.",
    },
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
    wrongFeedback:
      "The -17 choice adds 7 and 10 as if both numbers were negative, but only -10 is negative. Cancel 7 zero pairs from 7 HAVE chips and 10 OWE chips: 3 OWE chips remain, so 7 + (-10) = -3.",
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
    wrongFeedback:
      "Subtracting 9 - 4 to get -5 treats this like different signs cancelling, but both moves go left. Start at -9 and move 4 more left, and the distances add: 9 + 4 = 13 with the negative sign, so -9 + (-4) = -13.",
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
    wrongFeedback:
      "Earning $5 moves the balance right, it does not add another $5 of owing to make -$13. On the line, start at -8 and move 5 right: -7, -6, -5, -4, -3, so -8 + 5 = -3 and the balance is -$3.",
    visual: {
      kind: "numberLine", min: -9, max: 1, start: -8,
      jumps: [{ from: -8, to: -3, label: "+ $5" }],
      caption: "−$8 + $5 = −$3: Sam still owes $3.",
    },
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
      "Count it with counters before you use any shortcut. 12 OWE chips, 7 HAVE chips: 7 pairs cancel, 5 OWE chips are left standing, so −12 + 7 = −5. The shortcut teachers sometimes say — 'the sign matches the addend that's further from zero' — is just this counting, compressed: −12 is 12 from zero, 7 is only 7 from zero, so after cancelling, the negative side still has chips left. If the shortcut and the counting ever disagree, trust the counting.",
    visual: {
      kind: "numberLine", min: -13, max: 1, start: -12,
      jumps: [{ from: -12, to: -5, label: "+ 7" }],
      caption: "Start at −12. Adding 7 cancels seven zero pairs, and 5 negative counters are left standing: −12 + 7 = −5.",
    },
  },
];
