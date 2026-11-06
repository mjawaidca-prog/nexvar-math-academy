// Lesson G5U06 L1 - transcribed from curriculum/content/G5U06-fraction-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U06L1_GOAL =
  "I can add two fractions that share a denominator by counting unit fractions - the denominator stays the same because the size of the parts does not change. I give the sum in simplest form, as a mixed number when it is greater than 1.";

export const G5U06L1_VOCAB = [
  { term: "Unit fraction", def: "one equal part of a whole, like 1/8. Every fraction is a count of unit fractions." },
  { term: "Compose", def: "put unit parts together to build a quantity: 3/8 is composed of three 1/8 parts." },
  { term: "Common denominator", def: "the same denominator in both fractions, so both count the same size of part." },
  { term: "Sum", def: "the result of an addition." },
];

export const G5U06L1_TEACHING = {
  workedExample:
    "3/8 + 2/8. Step 1: Both fractions count eighths - the same size of part. The unit fraction is 1/8. Step 2: 3/8 is composed of three 1/8 parts; 2/8 is two more. Put them together: 3 parts + 2 parts = 5 parts, and every part is still an eighth. Step 3: 3/8 + 2/8 = 5/8. The denominator stays 8 because adding parts does not change the size of the parts. The same idea builds a whole: eight 1/8 parts compose 8/8 = 1. On the number line the same count looks like jumps: 3/8 from 0, then 2/8 more, landing on 5/8. Say it plainly: adding fractions with a common denominator is counting - and counting never changes what you are counting.",
  selfExplanation: {
    prompt: "Why does the denominator stay 8 in 3/8 + 2/8 = 5/8?",
    choices: [
      "The size of the parts does not change - we are counting eighths, and only the count grows",
      "The denominator stays because it counts all the parts that were shaded",
    ],
    answer: "The size of the parts does not change - we are counting eighths, and only the count grows",
  },
  paired: "1/6 + 4/6 -> count the sixths: 5/6",
  faded:
    "\"2/9 + 5/9: both fractions name ___ - the same size of part - so only the ___ changes: 2 + 5 = ___ ninths, written ___/9.\" -> ninths; count; 7; 7/9",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "3/8 + 2/8", parts: 8, shaded: 3, shadedB: 2 }], line: { divisions: 8, points: [{ at: { n: 5, d: 8 }, label: "5/8", tone: "result" }], jumps: [{ from: { n: 0, d: 1 }, to: { n: 3, d: 8 }, label: "+ 3/8" }, { from: { n: 3, d: 8 }, to: { n: 5, d: 8 }, label: "+ 2/8" }] }, caption: "Jump 3 eighths, then 2 more eighths: 5/8. The parts stayed eighths — the denominator never gets added." } satisfies VisualSpec,
  },
};

export const G5U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "2/7 + 3/7 = ___",
    answer: "5/7",
    hints: [
      "Do the two fractions count the same size of part?",
      "On a bar in sevenths, shade 2 parts, then 3 more - how many parts are shaded in total?",
      "Write the total count of sevenths over the denominator that names the part size.",
    ],
    wrongFeedback:
      "Only the count of parts changes. Add the numerators; the sevenths stay sevenths.",
  },
  {
    n: 2, type: "short",
    question: "1/10 + 4/10 = ___ (give the sum in simplest form)",
    answer: "1/2",
    hints: [
      "Count the tenths first - how many tenths altogether?",
      "On the line in tenths, that total lands exactly on the halfway post between 0 and 1.",
      "The halfway amount has a simpler name: divide the numerator and denominator of the tenths total by 5 and write it.",
    ],
    wrongFeedback:
      "Stop and compare: first count the tenths - 1/10 + 4/10 makes 5/10. That amount is exactly one half, so the finished form is simpler: divide both numbers by 5.",
  },
  {
    n: 3, type: "mc",
    question: "3/8 + 3/8 = (give the sum in simplest form)",
    choices: ["6/16", "6/8", "3/4", "3/8"], answer: "3/4",
    hints: [
      "Count the eighths - the parts are the same size, so what is added and what stays?",
      "The bar shows 6 eighth-parts shaded; that length is also covered by 3 quarter-parts.",
      "Pick the option that names the shaded length with the largest part size (the simplest form). (Option A adds the denominators; option B is the correct amount but not simplified.)",
    ],
    wrongFeedback:
      "Add only the numerators (3 + 3 eighths), then simplify 6/8 by dividing numerator and denominator by 2.",
  },
  {
    n: 4, type: "short",
    question: "5/12 + 5/12 = ___ (simplest form)",
    answer: "5/6",
    hints: [
      "Count the twelfths: 5 + 5.",
      "On the line, 10 twelfths is the same point as 5 sixths - each sixth covers 2 twelfths.",
      "Divide the numerator and denominator of the twelfths total by 2 and write the sum.",
    ],
    wrongFeedback:
      "Count the twelfths first: 5 + 5 = 10/12. Stop and compare: 10 and 12 both divide by 2 - simplify to finish.",
  },
  {
    n: 5, type: "short",
    question: "A bottle holds 3/10 L of juice. You pour in 4/10 L more. How much juice is in the bottle now?",
    answer: "7/10 L", accept: ["7/10"],
    hints: [
      "Joining two amounts of the same unit - which operation?",
      "On a bar in tenths, shade the juice already there, then the juice poured in.",
      "Count the shaded tenths and write the total over 10, with the unit L.",
    ],
    wrongFeedback:
      "Both amounts are in tenths of a litre, so count the tenths: 3 + 4.",
  },
  {
    n: 6, type: "short",
    question: "45/100 + 37/100 = ___ (simplest form)",
    answer: "41/50",
    hints: [
      "Both fractions count hundredths - add the counts, carefully: 45 + 37.",
      "On a hundredths bar, the total covers 82 of the 100 parts.",
      "Simplify the hundredths total by dividing numerator and denominator by 2, and write the sum.",
    ],
    wrongFeedback:
      "The denominator stays 100 while you add 45 + 37 = 82 hundredths; then simplify 82/100.",
  },
  {
    n: 7, type: "short",
    question: "7/9 + 5/9 = ___ (give a mixed number in simplest form)",
    answer: "1 1/3",
    hints: [
      "Count the ninths: 7 + 5. Is the total more than one whole?",
      "On the line in ninths, 9/9 = 1; the total lands 3 ninths past it.",
      "Write the total as 1 whole plus the leftover ninths, then simplify the fraction part by dividing by 3.",
    ],
    wrongFeedback:
      "Count the ninths first: 7 + 5 = 12 ninths. 9 ninths rebuild 1 whole, leaving 3 ninths - and 3/9 simplifies to 1/3. Finish both steps.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi adds 2/5 + 1/5 and writes 3/10, \"because you add the numerators and add the denominators.\" Find Ravi's mistake and write the correct sum.",
    answer: "3/5", accept: ["Ravi added the denominators, which would change the size of the parts. When the parts already match, the denominator names the part size and stays: 2/5 + 1/5 = 3/5.", "2/5 + 1/5 = 3/5"],
    hints: [
      "Check the size: is 3/10 bigger or smaller than 2/5 alone? Can a sum be smaller than one of the amounts added?",
      "On a bar in fifths, shade 2 fifths and 1 more fifth - how many fifths, and did the parts change size?",
      "Write the count of fifths over the denominator that was there all along.",
    ],
    wrongFeedback:
      "Adding the denominators invents a new, smaller part size (tenths). The parts were fifths before adding and are fifths after.",
  },
  {
    n: 9, type: "short",
    question: "Two ribbons, one 5/8 m long and one 3/8 m long, are sewn end to end. How long is the sewn ribbon?",
    answer: "1 m", accept: ["8/8 = 1 m", "1"],
    hints: [
      "The ribbons are joined - which operation, and what size of part do both lengths count?",
      "On the line in eighths, lay the second ribbon starting where the first ends: which mark do you reach?",
      "The total count of eighths makes exactly one whole - write it as a whole number of metres.",
    ],
    wrongFeedback:
      "5 eighths + 3 eighths = 8 eighths, and 8/8 is exactly 1 whole metre.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A recipe uses 5/6 cup of flour in the base and another 5/6 cup in the topping. How much flour is used in total? Give a mixed number in simplest form.",
    answer: "1 2/3 cups", accept: ["10/6 = 1 2/3 cups", "1 2/3"],
    hints: [
      "Both amounts count sixths - add the counts. Is the total more than one whole?",
      "6 sixths rebuild 1 cup on the bar; count the sixths left over past the whole.",
      "Write 1 whole plus the leftover sixths, then simplify the fraction part by dividing by 2.",
    ],
    wrongFeedback:
      "10 sixths is a fine count, but finish it: group 6 sixths into 1 whole, and simplify what remains.",
  },
];
