// Lesson G7U03 L4 - transcribed from curriculum/content/G7U03-L4-subtracting-mixed-numbers.md
import type { PracticeItem } from "../u04";

export const G7U03L4_GOAL =
  "I can subtract mixed numbers - and when the fractional part I start with is too small, I regroup one whole into parts before subtracting.";

export const G7U03L4_VOCAB = [
  { term: "Regroup", def: "trade one whole for an equal set of parts (1 = 4/4), so a too-small fractional part becomes big enough to subtract from; the value does not change." },
  { term: "Difference", def: "the result of a subtraction." },
  { term: "Fractional part", def: "the fraction piece of a mixed number." },
  { term: "Whole-number part", def: "the whole piece of a mixed number (in 5 1/4, the whole-number part is 5)." },
];

export const G7U03L4_TEACHING = {
  workedExample:
    "Subtract 4 7/8 - 1 3/8. Step 1: Compare the fractional parts first: 7/8 is bigger than 3/8, so no trade is needed. Step 2: Wholes: 4 - 1 = 3. Fractions: 7/8 - 3/8 = 4/8. Step 3: The difference is 3 4/8 = 3 1/2. Both models agree: 4 whole bars + an eighths bar with 7 parts shaded, 3 crossed out, and a 0-5 number line in eighths - start at 4 7/8, jump back 1 whole, then back 3/8, land on 3 1/2. Say it plainly: like parts leave like parts - wholes from wholes, eighths from eighths.",
  selfExplanation: {
    prompt: "Why do we compare the fractional parts before subtracting anything?",
    choices: [
      "To find out whether the starting fractional part is big enough, or whether a whole must be regrouped first",
      "Because fractions are always subtracted before whole numbers",
    ],
    answer: "To find out whether the starting fractional part is big enough, or whether a whole must be regrouped first",
  },
  paired: "5 5/6 - 2 1/4 -> in twelfths: 5 10/12 - 2 3/12 = 3 7/12",
  faded:
    "\"6 4/5 - 3 2/5 = 3 ___\" -> 2/5 (the difference is 3 2/5)",
};

export const G7U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Subtract: 3 5/7 - 1 2/7 = ___",
    answer: "2 3/7", accept: ["17/7"],
    hints: [
      "Is the starting fractional part big enough - is 5/7 more than 2/7?",
      "Wholes: 3 - 1 = 2; sevenths bar: 5 parts shaded, cross out 2.",
      "3 5/7 - 1 2/7 = 2 3/7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Subtract: 6 3/4 - 2 5/8 = ___",
    answer: "4 1/8", accept: ["33/8"],
    hints: [
      "The fractional parts have unlike denominators - what is the LCD?",
      "In eighths: 6 6/8 - 2 5/8; 6/8 is big enough, so no trade - subtract the parts on the bar.",
      "Wholes 4, fractions 1/8: the difference is 4 1/8.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Subtract: 5 1/6 - 2 1/2 = ___",
    choices: ["3 1/3", "2 2/3", "3 2/3", "2 1/3"], answer: "2 2/3",
    hints: [
      "In sixths, 2 1/2 = 2 3/6. Compare fractional parts: is 1/6 big enough to take away 3/6?",
      "Regroup on the bar: 5 1/6 = 4 7/6. Now subtract the parts.",
      "4 7/6 - 2 3/6 = 2 4/6 = 2 2/3. (Option C subtracts without regrouping and keeps the wholes untouched.)",
    ],
    wrongFeedback:
      "You subtracted the smaller fractional part from the bigger one because the real one was too small. That changes the question. Trade one whole for parts first - 6 1/3 is 5 4/3 - then subtract.",
  },
  {
    n: 4, type: "short",
    question: "Subtract: 8 2/9 - 3 5/6 = ___",
    answer: "4 7/18", accept: ["79/18"],
    hints: [
      "What is the LCD of 9 and 6? After converting, compare the fractional parts - is a trade needed?",
      "In eighteenths: 8 4/18 - 3 15/18; regroup 8 4/18 as 7 22/18 on the bar.",
      "7 22/18 - 3 15/18 = 4 7/18.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A rope is 4 1/2 m long. A piece 1 3/4 m long is cut off. How much rope is left?",
    answer: "2 3/4 m", accept: ["11/4", "11/4 m", "2 3/4"],
    hints: [
      "Which operation finds what is left, and is the starting fractional part big enough in quarters?",
      "In quarters: 4 2/4 - 1 3/4; regroup 4 2/4 as 3 6/4 on the bar.",
      "3 6/4 - 1 3/4 = 2 3/4 m.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 7 1/5 - 4 3/5 = ___",
    choices: ["3 2/5", "2 3/5", "3 3/5", "2 2/5"], answer: "2 3/5",
    hints: [
      "Compare fractional parts: 1/5 against 3/5 - what must happen first?",
      "Regroup: 7 1/5 = 6 6/5; the fifths bar now has 6 parts, cross out 3.",
      "6 6/5 - 4 3/5 = 2 3/5. (Option A flips the fractional parts and subtracts the smaller from the bigger.)",
    ],
    wrongFeedback:
      "You subtracted the smaller fractional part from the bigger one because the real one was too small. That changes the question. Trade one whole for parts first - 6 1/3 is 5 4/3 - then subtract.",
  },
  {
    n: 7, type: "short",
    question: "Subtract: 9 5/12 - 4 11/12 = ___",
    answer: "4 1/2", accept: ["9/2", "4 6/12"],
    hints: [
      "Compare 5/12 with 11/12 - trade needed?",
      "Regroup: 9 5/12 = 8 17/12; on the twelfths bar, cross out 11 parts from 17.",
      "8 17/12 - 4 11/12 = 4 6/12 = 4 1/2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"6 1/3 - 2 2/3 = 4 1/3, because 6 - 2 = 4 and 2/3 - 1/3 = 1/3.\" Find Ben's mistake and write the correct difference.",
    answer: "3 2/3", accept: ["11/3"],
    hints: [
      "Check the size: 6 1/3 - 2 2/3 must be less than 6 1/3 - 2 = 4 1/3 - is Ben's answer too big? What did he do when 1/3 was too small?",
      "On the bar, regroup one whole of 6 1/3 into thirds: 5 wholes and 4 thirds. Now subtract 2 2/3.",
      "5 4/3 - 2 2/3 = 3 2/3.",
    ],
    wrongFeedback:
      "You subtracted the smaller fractional part from the bigger one because the real one was too small. That changes the question. Trade one whole for parts first - 6 1/3 is 5 4/3 - then subtract.",
  },
  {
    n: 9, type: "short",
    question: "A bag of flour weighs 5 3/4 kg. A baker uses 1 7/8 kg from the bag. How much flour is left in the bag?",
    answer: "3 7/8 kg", accept: ["31/8", "31/8 kg", "3 7/8"],
    hints: [
      "In eighths, the starting amount is 5 6/8 - is 6/8 big enough to take away 7/8?",
      "Regroup: 5 6/8 = 4 14/8 on the bar, then subtract the parts.",
      "4 14/8 - 1 7/8 = 3 7/8 kg.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - regrouping with unlike denominators",
    question: "Subtract: 10 1/6 - 4 7/9 = ___",
    answer: "5 7/18", accept: ["97/18"],
    hints: [
      "What is the LCD of 6 and 9? After converting, compare the fractional parts.",
      "In eighteenths: 10 3/18 - 4 14/18; regroup 10 3/18 as 9 21/18 on the bar.",
      "9 21/18 - 4 14/18 = 5 7/18.",
    ],
  },
];
