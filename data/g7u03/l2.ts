// Lesson G7U03 L2 - transcribed from curriculum/content/G7U03-L2-adding-mixed-numbers.md
import type { PracticeItem } from "../u04";

export const G7U03L2_GOAL =
  "I can add two mixed numbers by adding the whole-number parts and the fractional parts - and when the fractional parts add to more than 1, I regroup the extra whole.";

export const G7U03L2_VOCAB = [
  { term: "Mixed number", def: "a number made of a whole-number part and a fractional part, like 2 3/5." },
  { term: "Fractional part", def: "the fraction piece of a mixed number (in 2 3/5, the fractional part is 3/5)." },
  { term: "Regroup", def: "trade one whole for an equal set of parts (1 = 6/6), or trade a set of parts equal to 1 for a whole, without changing the value." },
  { term: "Simplify", def: "rewrite a fraction in lowest terms." },
];

export const G7U03L2_TEACHING = {
  workedExample:
    "Add 2 3/5 + 1 1/5. Step 1: A mixed number is a sum: 2 3/5 means 2 + 3/5. So whole parts can join whole parts and fractional parts can join fractional parts. Step 2: Wholes: 2 + 1 = 3. Fractions: 3/5 + 1/5 = 4/5. Step 3: The sum is 3 4/5. Both models agree: two whole bars + a fifths bar with 3 + 1 parts shaded, and a 0-4 number line in fifths - start at 2 3/5, jump 1 whole, then jump 1/5 more, land on 3 4/5. Say it plainly: like parts join like parts - wholes with wholes, fifths with fifths.",
  selfExplanation: {
    prompt: "Why can the whole-number parts and the fractional parts be added separately?",
    choices: [
      "A mixed number is a sum of its whole part and its fraction part, so like parts can be combined",
      "Whole numbers and fractions are the same thing",
    ],
    answer: "A mixed number is a sum of its whole part and its fraction part, so like parts can be combined",
  },
  paired: "3 1/4 + 2 5/8 -> in eighths: 3 2/8 + 2 5/8 = 5 7/8",
  faded:
    "\"4 2/3 + 1 1/6: in sixths, 4 4/6 + 1 1/6 = 5 ___\" -> 5/6 (the sum is 5 5/6)",
};

export const G7U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 1 2/7 + 3 3/7 = ___",
    answer: "4 5/7", accept: ["33/7"],
    hints: [
      "Which parts join first - wholes or sevenths?",
      "Wholes: 1 + 3 = 4; sevenths bar: 2 + 3 = 5 sevenths.",
      "1 2/7 + 3 3/7 = 4 5/7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Add: 2 1/3 + 1 1/4 = ___",
    answer: "3 7/12", accept: ["43/12"],
    hints: [
      "The fractional parts have unlike denominators - what is the LCD of 3 and 4?",
      "In twelfths: 2 4/12 + 1 3/12; count the twelfths on the bar.",
      "Wholes 3, fractions 7/12: the sum is 3 7/12.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Add: 4 5/8 + 1 3/4 = ___",
    choices: ["5 8/12", "6 3/8", "5 3/8", "6 5/8"], answer: "6 3/8",
    hints: [
      "Rewrite 3/4 in eighths first. Do the fractional parts pass 1 whole?",
      "4 5/8 + 1 6/8: the eighths bar shows 11 eighths - that is 1 whole and 3 eighths.",
      "5 11/8 = 6 3/8. (Option C keeps 3/8 but forgets to add the regrouped whole.)",
    ],
    wrongFeedback:
      "Your fractional part, 11/8, is bigger than 1. Trade 8/8 for one whole and add it to the whole-number part - the answer grows by that whole.",
  },
  {
    n: 4, type: "short",
    question: "Add: 5 2/9 + 2 5/6 = ___",
    answer: "8 1/18", accept: ["145/18"],
    hints: [
      "What is the LCD of 9 and 6?",
      "In eighteenths: 5 4/18 + 2 15/18 = 7 19/18 on the bar - the fractional part passes a whole.",
      "7 19/18 = 8 1/18.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A carpenter joins a board 2 3/4 m long to a board 1 1/2 m long, end to end. How long is the joined board?",
    answer: "4 1/4 m", accept: ["17/4", "17/4 m", "4 1/4"],
    hints: [
      "What operation joins two lengths?",
      "In quarters: 2 3/4 + 1 2/4 = 3 5/4 on the line - 5/4 passes one whole.",
      "3 5/4 = 4 1/4 m.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Add: 3 4/5 + 2 3/10 = ___",
    choices: ["5 7/15", "6 1/10", "5 1/10", "6 7/10"], answer: "6 1/10",
    hints: [
      "Rewrite 4/5 in tenths. Then add the parts.",
      "3 8/10 + 2 3/10: the tenths bar shows 11 tenths = 1 whole + 1 tenth.",
      "5 11/10 = 6 1/10. (Option C is the no-regroup slip.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "Add: 6 5/12 + 3 7/18 = ___",
    answer: "9 29/36", accept: ["353/36"],
    hints: [
      "List multiples of 12 and 18 - what is the LCD?",
      "In thirty-sixths: 6 15/36 + 3 14/36; the fractional parts stay under 1 this time.",
      "Wholes 9, fractions 29/36: the sum is 9 29/36.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah says: \"2 2/3 + 1 3/4 = 3 5/7, because 2 + 1 = 3, 2 + 3 = 5, and 3 + 4 = 7.\" Find Noah's two mistakes and write the correct sum.",
    answer: "4 5/12", accept: ["53/12", "53/12 = 4 5/12"],
    hints: [
      "Check the size: each addend is more than 2 1/2, so can the sum be as small as 3 5/7? What else did Noah do to the denominators?",
      "Rewrite both fractional parts in twelfths on the bar: 2/3 = 8/12 and 3/4 = 9/12 - the twelfths pass a whole.",
      "2 8/12 + 1 9/12 = 3 17/12 = 4 5/12.",
    ],
    wrongFeedback:
      "You added the denominators. Thirds and quarters are different sizes of part, so 2/3 + 3/4 cannot be counted until both name the same size of part. Convert to twelfths first, then add the parts.",
  },
  {
    n: 9, type: "short",
    question: "Tank A holds 3 7/10 L of water and Tank B holds 2 4/5 L. How much water do the two tanks hold altogether?",
    answer: "6 1/2 L", accept: ["13/2", "13/2 L", "6 1/2", "6 5/10 L"],
    hints: [
      "What operation combines the two amounts?",
      "In tenths: 3 7/10 + 2 8/10 = 5 15/10 on the line - regroup the 15 tenths.",
      "5 15/10 = 6 5/10 = 6 1/2 L.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - regrouping with unlike denominators",
    question: "Add: 4 11/12 + 3 5/8 = ___",
    answer: "8 13/24", accept: ["205/24"],
    hints: [
      "What is the LCD of 12 and 8?",
      "In twenty-fourths: 4 22/24 + 3 15/24 = 7 37/24 - count on the bar how many whole 24/24s hide in 37/24.",
      "7 37/24 = 8 13/24.",
    ],
  },
];
