// Lesson G7U03 L5 - transcribed from curriculum/content/G7U03-L5-fraction-problem-solving.md
import type { PracticeItem } from "../u04";

export const G7U03L5_GOAL =
  "I can solve one-step and two-step problems with fractions and mixed numbers: I decide which operation the story needs, estimate first, calculate, and check the size of my answer.";

export const G7U03L5_VOCAB = [
  { term: "Estimate", def: "a quick benchmark guess at the answer's size before calculating, used to check the real answer." },
  { term: "Two-step problem", def: "a problem that needs two operations in a planned order, like adding what was used, then subtracting from what there was." },
  { term: "Sum", def: "the result of an addition." },
  { term: "Difference", def: "the result of a subtraction." },
];

export const G7U03L5_TEACHING = {
  workedExample:
    "A trail is 7/8 km long to the lookout. Sara has walked 1/2 km. How much farther does she have to walk? Step 1: Read for structure - the WHOLE distance (7/8) and ONE PART (1/2) are known; the other part is missing. Missing part means subtract. Step 2: Estimate: 7/8 is about 1 and 1/2 = 1/2, so the answer is a bit less than 1/2. Step 3: 7/8 - 1/2 = 7/8 - 4/8 = 3/8 km. Check: 3/8 is a bit less than 1/2. Both models agree: a bar in eighths with the walked 4/8 shaded and the remaining 3/8 marked as the missing part, and a 0-1 number line in eighths with the gap from 1/2 to 7/8 bracketed. Say it plainly: joining parts means add; knowing the whole and one part means subtract to find the other part.",
  selfExplanation: {
    prompt: "This problem is a subtraction because...",
    choices: [
      "We know the whole distance and one part, and we need the missing part",
      "The numbers in the problem are fractions",
    ],
    answer: "We know the whole distance and one part, and we need the missing part",
  },
  paired:
    "A jug held 3/4 L. After more water was poured in, it held 1 5/8 L. How much water was poured in? -> 1 5/8 - 3/4 = 13/8 - 6/8 = 7/8 L",
  faded:
    "\"Sam ran 5/6 km on Monday and 3/4 km on Tuesday. Total distance = 5/6 + 3/4 = 10/12 + 9/12 = ___\" -> 19/12 = 1 7/12 km",
};

export const G7U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two pieces of string, 5/8 m and 3/4 m, are tied together. What is their total length?",
    answer: "1 3/8 m", accept: ["11/8", "11/8 m", "1 3/8"],
    hints: [
      "Two pieces joined into one length - which operation?",
      "In eighths on the bar: 5/8 + 6/8.",
      "5/8 + 6/8 = 11/8 = 1 3/8 m.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A path is 9/10 km long. You have walked 2/3 km. How much of the path is left to walk?",
    answer: "7/30 km", accept: ["7/30"],
    hints: [
      "Whole and one part known, missing part needed - which operation? Estimate first: is the answer more or less than 1/2?",
      "LCD 30: 9/10 = 27/30 and 2/3 = 20/30 on the line; bracket the gap.",
      "27/30 - 20/30 = 7/30 km.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A bag weighs 5 1/2 kg. After some apples are removed, it weighs 3 3/4 kg. How much weight was removed?",
    choices: ["9 1/4 kg", "1 3/4 kg", "2 1/4 kg", "1 1/4 kg"], answer: "1 3/4 kg",
    hints: [
      "The bag got lighter - are we joining or taking away?",
      "In quarters: 5 2/4 - 3 3/4; the fractional part is too small, so regroup to 4 6/4 on the bar.",
      "4 6/4 - 3 3/4 = 1 3/4 kg. (Option A adds the two weights.)",
    ],
    wrongFeedback:
      "The story gives the whole amount and one part - nothing is being joined. Draw the bar: shade the known part and mark the missing part with a question mark. Missing part means subtract.",
  },
  {
    n: 4, type: "short",
    question: "Which is greater: 3/4 + 1/6, or 5/6 - 1/12? Show both values.",
    answer: "3/4 + 1/6 is greater: 11/12 vs 3/4",
    accept: ["3/4 + 1/6", "11/12 is greater than 3/4", "The sum, 11/12", "3/4 + 1/6 = 11/12 and 5/6 - 1/12 = 3/4"],
    hints: [
      "Work out each side separately - what denominator do both calculations share?",
      "In twelfths: 9/12 + 2/12 on the bar, and 10/12 - 1/12 on the line.",
      "3/4 + 1/6 = 11/12 and 5/6 - 1/12 = 9/12, so the sum is greater.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A cyclist rides 2 5/6 km, rests, then rides 1 3/4 km more. How far did she ride in total?",
    answer: "4 7/12 km", accept: ["55/12", "55/12 km", "4 7/12"],
    hints: [
      "Two legs of one ride joined - which operation?",
      "In twelfths: 2 10/12 + 1 9/12 = 3 19/12 on the bar - the fractional part passes a whole.",
      "3 19/12 = 4 7/12 km.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 4 2/5 - 1 5/6 = ___",
    choices: ["3 17/30", "2 17/30", "2 7/30", "3 7/30"], answer: "2 17/30",
    hints: [
      "LCD of 5 and 6? After converting, compare the fractional parts - trade needed?",
      "In thirtieths: 4 12/30 - 1 25/30; regroup to 3 42/30 on the bar.",
      "3 42/30 - 1 25/30 = 2 17/30. (Option A keeps the wholes 4 - 1 = 3 without regrouping.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "Calculate: 5/6 + 1/3 - 1/4 = ___",
    answer: "11/12",
    hints: [
      "One denominator serves all three - what is the LCD of 6, 3 and 4?",
      "In twelfths on the line: start at 10/12, jump forward 4/12, back 3/12.",
      "10/12 + 4/12 - 3/12 = 11/12.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, word problem",
    question:
      "Tom says: \"I had 3 1/2 L of juice and drank 1 3/4 L, so I have 2 1/4 L left, because 3 - 1 = 2 and 3/4 - 1/2 = 1/4.\" Find Tom's mistake and write the correct amount left.",
    answer: "1 3/4 L", accept: ["7/4", "7/4 L", "1 3/4"],
    hints: [
      "Check the size: he drank 1 3/4 from 3 1/2 - almost half. Can 2 1/4 (nearly two-thirds) really be left? Where did his 1/4 come from?",
      "On the bar: 3 2/4 with 1 3/4 to remove - the 2/4 is too small, so regroup one whole into quarters first.",
      "2 6/4 - 1 3/4 = 1 3/4 L.",
    ],
    wrongFeedback:
      "You took the smaller fractional part from the bigger one because the real one was too small. That changes the story. Regroup one whole into parts first, then subtract what the story says to subtract.",
  },
  {
    n: 9, type: "short",
    question: "A gardener plants 2/5 of a garden with tomatoes and 1/4 of it with peppers. (a) What fraction of the garden is planted in total? (b) What fraction is still unplanted?",
    answer: "(a) 13/20 (b) 7/20",
    accept: ["13/20 planted, 7/20 unplanted", "13/20 and 7/20", "13/20, 7/20"],
    hints: [
      "Part (a) joins two parts of the same whole. Part (b) asks what is missing from 1 whole.",
      "In twentieths on the bar: 8/20 + 5/20 shaded for (a); count the unshaded twentieths for (b).",
      "(a) 2/5 + 1/4 = 8/20 + 5/20 = 13/20. (b) 1 - 13/20 = 7/20.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - mixed-number subtraction in context, regrouping",
    question: "A water tank holds 8 1/3 L. A family uses 3 5/6 L for cooking and washing. How much water remains in the tank?",
    answer: "4 1/2 L", accept: ["9/2", "9/2 L", "4 1/2", "4 3/6 L"],
    hints: [
      "Which operation finds what remains? Estimate: about 8 minus about 4 - near what whole number should the answer land?",
      "In sixths: 8 2/6 - 3 5/6; the fractional part is too small, so regroup 8 2/6 as 7 8/6 on the bar.",
      "7 8/6 - 3 5/6 = 4 3/6 = 4 1/2 L.",
    ],
  },
];
