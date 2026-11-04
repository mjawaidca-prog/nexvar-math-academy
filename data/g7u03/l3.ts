// Lesson G7U03 L3 - transcribed from curriculum/content/G7U03-L3-subtracting-fractions.md
import type { PracticeItem } from "../u04";

export const G7U03L3_GOAL =
  "I can subtract any two positive fractions by rewriting them with a common denominator, jumping back on the number line - and I can check my answer is sensible with benchmarks.";

export const G7U03L3_VOCAB = [
  { term: "Difference", def: "the result of a subtraction; how much is left, or how far apart two amounts are." },
  { term: "Benchmark", def: "a familiar reference fraction - 0, 1/2, 1 - used to estimate and check whether an answer is a sensible size." },
  { term: "Common denominator", def: "the same denominator for both fractions, so both name the same size of part (LCD from L1)." },
  { term: "Simplest form", def: "a fraction rewritten in lowest terms (6/9 in simplest form is 2/3)." },
];

export const G7U03L3_TEACHING = {
  workedExample:
    "Subtract 7/8 - 1/4. Step 1: The parts are different sizes. You can only count back parts that match the parts you start with, so rewrite 1/4 in eighths: 1/4 = 2/8. Step 2: 7/8 - 2/8 = 5/8. Both models agree: an eighths bar with 7 parts shaded and 2 crossed out, and a 0-2 number line in eighths - start at 7/8, jump back 2/8, land on 5/8. Say it plainly: subtraction counts back parts of the same size. The denominator does not change, because the size of the parts does not change.",
  selfExplanation: {
    prompt: "Why must 1/4 become 2/8 before subtracting?",
    choices: [
      "You can only count back parts that are the same size as the parts you start with",
      "Eighths always give bigger answers than quarters",
    ],
    answer: "You can only count back parts that are the same size as the parts you start with",
  },
  paired: "5/6 - 1/3 -> 1/3 = 2/6, so 5/6 - 2/6 = 3/6 = 1/2",
  faded:
    "\"11/12 - 3/4: 3/4 = 9/12, so 11/12 - 9/12 = ___\" -> 2/12 = 1/6",
};

export const G7U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Subtract: 8/9 - 5/9 = ___",
    answer: "1/3", accept: ["3/9"],
    hints: [
      "Do these fractions already share a denominator?",
      "On the ninths bar, 8 parts shaded, cross out 5 - how many ninths remain, in simplest form?",
      "8/9 - 5/9 = 3/9 = 1/3.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Subtract: 9/10 - 3/5 = ___",
    answer: "3/10",
    hints: [
      "Are 10 and 5 related? What do you rewrite?",
      "In tenths: 3/5 = 6/10; start at 9/10 on the line and jump back 6/10.",
      "9/10 - 6/10 = 3/10.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Subtract: 5/6 - 3/8 = ___",
    choices: ["2/2", "11/24", "1/4", "13/24"], answer: "11/24",
    hints: [
      "Benchmark check first: 5/6 is close to 1 and 3/8 is close to 1/2, so the answer should be near 1/2. Which options survive?",
      "LCD 24: 5/6 = 20/24 and 3/8 = 9/24 on the bar.",
      "20/24 - 9/24 = 11/24. (Option A subtracts straight across.)",
    ],
    wrongFeedback:
      "You subtracted the denominators. The denominator names the size of the parts - it is never subtracted. Rewrite both fractions with a common denominator, then subtract only the numerators.",
  },
  {
    n: 4, type: "short",
    question: "Subtract: 7/9 - 2/5 = ___",
    answer: "17/45",
    hints: [
      "What is the LCD of 9 and 5?",
      "In forty-fifths: 7/9 = 35/45 and 2/5 = 18/45; jump back 18/45 on the line.",
      "35/45 - 18/45 = 17/45.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A ribbon is 5/6 m long. You cut off a piece 1/4 m long. How much ribbon is left?",
    answer: "7/12 m", accept: ["7/12"],
    hints: [
      "Taking away a piece - which operation, and what is being taken from what?",
      "LCD 12: 5/6 = 10/12 and 1/4 = 3/12 on the bar.",
      "10/12 - 3/12 = 7/12 m.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 11/15 - 1/3 = ___",
    choices: ["10/12", "2/5", "10/15", "3/5"], answer: "2/5",
    hints: [
      "Does 1/3 need rewriting before it can be taken from fifteenths?",
      "1/3 = 5/15; on the fifteenths bar, 11 parts shaded, cross out 5.",
      "11/15 - 5/15 = 6/15 = 2/5. (Option C subtracts the numerators without converting 1/3.)",
    ],
    wrongFeedback:
      "The numerators can only be counted together once both fractions name the same size of part. 1/3 is 5/15 - convert first, then subtract.",
  },
  {
    n: 7, type: "short",
    question: "Subtract: 13/16 - 5/8 = ___",
    answer: "3/16",
    hints: [
      "Which fraction needs rewriting, and into what?",
      "5/8 = 10/16; start at 13/16 on the line, jump back 10/16.",
      "13/16 - 10/16 = 3/16.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"2/3 - 1/4 = 1, because 2 - 1 = 1 and 4 - 3 = 1, so the answer is 1/1.\" Find Priya's mistake and write the correct difference.",
    answer: "5/12",
    hints: [
      "Use benchmarks: 2/3 - 1/4 must be less than 2/3. Is Priya's answer? What did she do to the denominators?",
      "Rewrite both fractions in twelfths on the bar: 2/3 = 8/12 and 1/4 = 3/12.",
      "8/12 - 3/12 = 5/12.",
    ],
    wrongFeedback:
      "You subtracted the denominators. The denominator names the size of the parts - it is never subtracted. Rewrite both fractions with a common denominator, then subtract only the numerators.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 7/8 L of juice. You pour out 2/5 L. How much juice is left in the jug?",
    answer: "19/40 L", accept: ["19/40"],
    hints: [
      "Estimate with benchmarks: 7/8 is close to 1, 2/5 is close to 1/2 - the answer should be near 1/2.",
      "LCD 40: 7/8 = 35/40 and 2/5 = 16/40 on the bar.",
      "35/40 - 16/40 = 19/40 L.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - unlike denominators, simplest form",
    question: "Subtract: 5/6 - 3/10 = ___. Give the answer in simplest form.",
    answer: "8/15", accept: ["16/30"],
    hints: [
      "What is the LCD of 6 and 10?",
      "In thirtieths: 5/6 = 25/30 and 3/10 = 9/30; jump back on the line, then simplify what is left.",
      "25/30 - 9/30 = 16/30 = 8/15.",
    ],
    wrongFeedback:
      "16/30 is correct, but both numbers share a factor of 2. Rewrite it as 8/15 so the answer is in simplest form.",
  },
];
