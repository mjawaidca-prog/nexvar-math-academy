// Lesson G5U06 L2 - transcribed from curriculum/content/G5U06-fraction-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U06L2_GOAL =
  "I can subtract two fractions that share a denominator by taking unit parts away while the part size stays the same - including subtracting from 1 whole and working with improper fractions. I give the difference in simplest form.";

export const G5U06L2_VOCAB = [
  { term: "Decompose", def: "break a quantity into unit parts: 7/8 decomposes into seven 1/8 parts, ready to work with." },
  { term: "Difference", def: "the result of a subtraction: what is left, or how far apart two amounts are." },
  { term: "Unit fraction", def: "one equal part of a whole; subtraction removes unit parts, never changes their size. (Review from L1.)" },
  { term: "Common denominator", def: "the same denominator in both fractions, so both count the same size of part. (Review from L1.)" },
];

export const G5U06L2_TEACHING = {
  workedExample:
    "7/8 - 3/8. Step 1: Decompose 7/8 into seven 1/8 parts. Both fractions count eighths - same part size. Step 2: Take away 3 of the eighth-parts. The parts that remain are still eighths; their size never changed. Step 3: 7 - 3 = 4 parts left: 4/8. Simplify: 4/8 = 1/2. Say it plainly: subtraction removes parts. It never touches the denominator, because the denominator is the size of the parts, not a count of them.",
  selfExplanation: {
    prompt: "Why does the denominator stay 8 in 7/8 - 3/8?",
    choices: [
      "We are removing eighth-parts; the size of each part does not change",
      "Taking parts away leaves fewer parts in the whole, so the denominator should get smaller",
    ],
    answer: "We are removing eighth-parts; the size of each part does not change",
  },
  paired: "5/6 - 1/6 -> 4/6, simplified: 2/3",
  faded:
    "\"9/11 - 4/11: count the elevenths left after taking 4 away from 9: ___ elevenths, written ___/11.\" -> 5; 5/11",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "7/8 − 3/8: cross out 3/8", parts: 8, shaded: 7, crossedOut: 3 }], line: { divisions: 8, points: [{ at: { n: 7, d: 8 }, label: "7/8" }, { at: { n: 4, d: 8 }, label: "4/8", sublabel: "1/2", tone: "result" }], jumps: [{ from: { n: 7, d: 8 }, to: { n: 4, d: 8 }, label: "− 3/8" }] }, caption: "Cross out 3 eighths and jump back 3: 4/8 are left — that is 1/2." } satisfies VisualSpec,
  },
};

export const G5U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5/9 - 2/9 = ___ (simplest form)",
    answer: "1/3",
    hints: [
      "Both fractions count ninths - how many ninths remain after taking 2 away from 5?",
      "On the bar in ninths, cross out 2 of the 5 shaded parts and count what is left.",
      "The leftover count over 9 can be simplified: divide numerator and denominator by 3 and write the difference.",
    ],
    wrongFeedback:
      "Subtract the counts (5 - 2 ninths), keep the denominator, then simplify 3/9.",
  },
  {
    n: 2, type: "short",
    question: "9/10 - 3/10 = ___ (simplest form)",
    answer: "3/5",
    hints: [
      "How many tenths are left after taking 3 tenths from 9 tenths?",
      "On the line in tenths, start at 9/10 and jump back 3 tenths - where do you land?",
      "Simplify the landing fraction by dividing numerator and denominator by 2.",
    ],
    wrongFeedback:
      "Count the tenths left first: 9 - 3 = 6/10. Stop and compare: 6 and 10 both divide by 2 - simplify to finish.",
  },
  {
    n: 3, type: "mc",
    question: "7/12 - 5/12 = (give the difference in simplest form)",
    choices: ["2/12", "1/6", "2/0", "12/12"], answer: "1/6",
    hints: [
      "Count the twelfths left: 7 - 5.",
      "On the bar, 2 twelfths cover the same length as 1 sixth.",
      "Pick the option that names the leftover length in simplest form. (Option A is correct but unsimplified; option C subtracts the denominators.)",
    ],
    wrongFeedback:
      "Take away the counts only - 2 twelfths remain - then simplify: 2/12 = 1/6.",
  },
  {
    n: 4, type: "short",
    question: "1 - 5/8 = ___",
    answer: "3/8",
    hints: [
      "Rename 1 in eighths first - how many eighths is the whole?",
      "On the bar, shade the whole (8 eighths), then cross out 5 eighths.",
      "Count the eighths still shaded and write them over 8.",
    ],
    wrongFeedback:
      "You cannot take eighths from \"1\" until 1 is decomposed into 8/8. Then count what remains.",
  },
  {
    n: 5, type: "short",
    question: "A tank is 11/12 full of water. During the day, 5/12 of the tank is used. How full is the tank now? Give the answer in simplest form.",
    answer: "1/2 full", accept: ["1/2"],
    hints: [
      "Amount left = start minus used - which operation, and what size of part?",
      "On a bar in twelfths, cross out the 5 used twelfths from the 11.",
      "Count the remaining twelfths and simplify - the result is a familiar benchmark.",
    ],
    wrongFeedback:
      "11 - 5 = 6 twelfths left. Finish by simplifying 6/12.",
  },
  {
    n: 6, type: "short",
    question: "13/10 - 6/10 = ___",
    answer: "7/10",
    hints: [
      "Both count tenths, even past 1 - how many tenths remain?",
      "On the line in tenths, start at 13/10 and jump back 6 tenths.",
      "Write the landing mark as a fraction over 10.",
    ],
    wrongFeedback:
      "Improper fractions subtract the same way: count the parts, take away, keep the part size.",
  },
  {
    n: 7, type: "short",
    question: "15/8 - 7/8 = ___",
    answer: "1", accept: ["8/8"],
    hints: [
      "How many eighths remain after taking 7 from 15?",
      "On the line, the landing mark is a whole-number post - which one?",
      "8 eighths rebuild a whole: write the difference as that whole number.",
    ],
    wrongFeedback:
      "15 - 7 = 8 eighths, and 8/8 is exactly 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "June computes 4/5 - 1/5 = 3/0, \"because 4 - 1 = 3 and 5 - 5 = 0.\" Find June's mistake and write the correct difference.",
    answer: "3/5", accept: ["June subtracted the denominators. The denominator is never subtracted - it names the size of the parts, and fifths stay fifths: 4/5 - 1/5 = 3/5. (A denominator of 0 is also impossible - it would mean the whole was split into no parts at all.)", "4/5 - 1/5 = 3/5"],
    hints: [
      "Look at June's denominator: can a whole be split into 0 parts? What does the denominator actually name?",
      "On a bar in fifths, shade 4 parts and cross out 1 - what size are the parts that remain?",
      "Write the leftover count over the denominator that names that part size.",
    ],
    wrongFeedback:
      "Subtraction removes parts; it never removes the part size. The fifths stay fifths - only their count changes.",
  },
  {
    n: 9, type: "short",
    question: "A pizza is cut into 12 equal slices. At noon, 11/12 of the pizza is left. At snack time, 7/12 of the whole pizza is eaten. What fraction of the pizza is left now? Give the answer in simplest form.",
    answer: "1/3 of the pizza", accept: ["1/3"],
    hints: [
      "Start amount minus eaten amount - which operation?",
      "On a bar in twelfths, cross out 7 twelfths from the 11 that were left.",
      "Count the remaining twelfths and simplify by dividing numerator and denominator by 4.",
    ],
    wrongFeedback:
      "11 - 7 = 4 twelfths left. Finish by simplifying 4/12.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Subtract: 17/12 - 5/12. Give the answer as a whole or mixed number in simplest form.",
    answer: "1", accept: ["1; check: 1 + 5/12 = 12/12 + 5/12 = 17/12 - the check returns the starting amount, so the subtraction is right"],
    hints: [
      "Count the twelfths: 17 - 5. What whole or mixed number is that count of twelfths?",
      "On the line, the difference lands exactly on a whole-number post - which one?",
      "For the check, write your answer in twelfths and add 5/12; the total should match the amount you started with.",
    ],
    wrongFeedback:
      "17 - 5 = 12 twelfths = 1 whole. If your check does not rebuild 17/12, the error is in the count, not the check.",
  },
];
