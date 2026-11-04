// Lesson G8U01 L4 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L4)
import type { PracticeItem } from "../u04";

export const G8U01L4_GOAL =
  "I can divide any two rational numbers, check every quotient by multiplying back, and explain why division by zero has no answer.";

export const G8U01L4_VOCAB = [
  { term: "Quotient", def: "the result of a division; it answers \"how many of the divisor fit in the dividend?\" or \"what factor times the divisor gives the dividend?\"" },
  { term: "Reciprocal", def: "the number that multiplies a number to give 1: the reciprocal of 4 is 1/4, and of -3/4 is -4/3. Division will be rebuilt on reciprocals in L5." },
  { term: "Inverse operation", def: "division undoes multiplication: a / b is the missing factor in b x ___ = a. Every quotient can be CHECKED by multiplying back." },
];

export const G8U01L4_TEACHING = {
  workedExample:
    "-56 / 7 and -56 / (-7). Step 1: Rewrite each as a missing factor: -56 / 7 asks \"7 x ___ = -56?\" The factor is negative (a positive 7 times a positive cannot give -56): ___ = -8. Check: 7 x (-8) = -56. So -56 / 7 = -8. Step 2: -56 / (-7) asks \"-7 x ___ = -56?\" Now the factor must be POSITIVE (two negatives multiply to a positive): ___ = 8. Check: (-7) x 8 = -56. So -56 / (-7) = 8. Conclusion: division inherits multiplication's sign rules, because division IS multiplication read backwards - different signs -> negative quotient, same signs -> positive quotient.",
  selfExplanation: {
    prompt: "Why does -56 / (-7) have a positive answer?",
    choices: [
      "Because it asks for the missing factor in -7 x ___ = -56, and only a positive factor times a negative gives a negative product",
      "Because division answers are always positive",
    ],
    answer: "Because it asks for the missing factor in -7 x ___ = -56, and only a positive factor times a negative gives a negative product",
  },
  paired: "72 / (-9) -> \"-9 x ___ = 72?\" -> -8 (check: -9 x -8 = 72)",
  faded:
    "\"-96 / (-12): the missing factor in -12 x ___ = -96 has sign ___ and magnitude 96 / 12 = 8, so the quotient is ___.\" -> positive; 8",
};

export const G8U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "-54 / 9 = ___",
    answer: "-6",
    hints: [
      "Ask it as a missing factor: 9 x ___ = -54 - what sign must the factor have?",
      "On the line: how many jumps of +9 does it take to reach -54 - and why is the count negative?",
      "Magnitude 54 / 9, with the different-signs sign.",
    ],
  },
  {
    n: 2, type: "short",
    question: "-36 / (-4) = ___",
    answer: "9",
    hints: [
      "Missing factor: -4 x ___ = -36. Same-sign product, so the factor is...?",
      "Check candidates by multiplying: does -4 x 9 or -4 x -9 give -36?",
      "Magnitude 36 / 4, sign positive.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "(-2.4) / 0.3 = ?",
    choices: ["-8", "8", "-0.8", "0.8"], answer: "-8",
    hints: [
      "Sign first: different signs. Then scale: multiply both numbers by 10 - what whole-number division appears?",
      "Missing factor: 0.3 x ___ = -2.4. How many 0.3s in 2.4?",
      "24 / 3 for the magnitude, different-signs sign - choose.",
    ],
    wrongFeedback:
      "C (-0.8) is the \"move the decimal once\" slip; the true magnitude is 8, not 0.8.",
  },
  {
    n: 4, type: "short",
    question: "0 / (-7) = ___",
    answer: "0",
    hints: [
      "Missing factor: -7 x ___ = 0. What number times -7 gives 0?",
      "Zero divided into pieces is still zero - nothing is being shared out.",
      "Only one number passes the check -7 x ___ = 0; name it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A debt of $96 is split equally among 8 people. Write the division in signed form, and give each person's signed share.",
    answer: "-$12", accept: ["-12", "-96 / 8 = -12, so each person's share is -$12 (each owes $12)"],
    hints: [
      "A debt is a negative total; equal splitting is division - write it signed.",
      "Missing factor: 8 x ___ = -96.",
      "Magnitude 96 / 8, sign negative because the total is a debt.",
    ],
  },
  {
    n: 6, type: "short",
    question: "-9.6 / (-1.2) = ___",
    answer: "8",
    hints: [
      "Same signs - sign of the quotient? Then scale both by 10.",
      "Missing factor: -1.2 x ___ = -9.6; how many 1.2s in 9.6?",
      "96 / 12 for the magnitude, positive sign.",
    ],
  },
  {
    n: 7, type: "short",
    question: "-45 / 0 = ___",
    answer: "Undefined", accept: ["Undefined - no answer exists", "No answer exists"],
    hints: [
      "Try the check: what number times 0 could give -45?",
      "0 times anything is 0. Can the check EVER pass?",
      "When no number passes the multiply-back check, the division has a special status - name it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"-18 / (-3) = -6, because 18 / 3 = 6 and division keeps the negative signs.\" Find Tom's mistake and write the correct quotient, with its check.",
    answer: "6", accept: ["Tom applied the sign of the numbers instead of the sign rule: same signs give a POSITIVE quotient. -18 / (-3) = 6. Check: (-3) x 6 = -18."],
    hints: [
      "Run Tom's own check: multiply his answer back - (-3) x (-6) = +18, not -18. His answer fails its own check; what does that tell you?",
      "Missing factor: -3 x ___ = -18 needs a factor whose product with a negative is negative - which sign is that?",
      "Magnitude 18 / 3 with the same-signs sign - then verify by multiplying back.",
    ],
    wrongFeedback:
      "Division has no memory of the original signs - it has a rule that comes from multiplication: same signs -> positive quotient, different signs -> negative. Always settle it by multiplying your answer back.",
  },
  {
    n: 9, type: "short",
    question: "Over 3 hours, a temperature fell steadily by 13.5°C in total. What was the average change per hour, signed?",
    answer: "-4.5°C per hour", accept: ["-4.5", "-4.5°C/h"],
    hints: [
      "A steady fall shared over equal hours is a division - and the total change is negative. Write it.",
      "Missing factor: 3 x ___ = -13.5.",
      "Magnitude 13.5 / 3, sign of a fall.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "-3/4 / (-0.25) = ___",
    answer: "3",
    hints: [
      "The two numbers wear different forms - rewrite -0.25 as a fraction (or -3/4 as a decimal) so the division is one-form. What is -0.25 as a fraction?",
      "Now it reads -3/4 / (-1/4): \"how many -1/4s fit in -3/4?\" - count them on the line.",
      "Same signs -> positive; the count of quarter-units in 3/4 is the magnitude.",
    ],
  },
];
